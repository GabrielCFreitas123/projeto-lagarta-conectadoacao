(() => {
    const pontos = Entrega.pontos;
    const form = document.querySelector('#form-endereco');
    const campo = document.querySelector('#endereco-doador');
    const botao = form.querySelector('button');
    const status = document.querySelector('#status-endereco');
    const resultados = document.querySelector('#enderecos-encontrados');
    const sugestao = document.querySelector('#sugestao-entrega');
    const opcoes = [...document.querySelectorAll('.opcao-entrega')];
    const painel = document.querySelector('#entrega-selecionada');
    const rota = document.querySelector('#rota-entrega');
    let origem = Entrega.ler().origem;
    let requisicao = null;
    let versao = 0;

    function distanciaKm(a, b) {
        const rad = valor => valor * Math.PI / 180;
        const h = Math.sin(rad(b[1] - a[1]) / 2) ** 2 +
            Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(rad(b[0] - a[0]) / 2) ** 2;
        return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
    }

    function atualizarRota() {
        const escolhido = document.querySelector('[name="local-entrega"]:checked');
        painel.hidden = !escolhido;
        if (!escolhido) {
            rota.removeAttribute('href');
            return;
        }
        const nome = escolhido.closest('label').querySelector('strong').textContent;
        document.querySelector('#resumo-entrega').textContent = 'Local escolhido: ' + nome + '. A escolha não agenda a entrega.';
        Entrega.salvar({ local: escolhido.value });
        rota.href = Entrega.urlRota(escolhido.value, origem);
    }

    function atualizarDistancias() {
        let maisProximo = null;
        opcoes.forEach(opcao => {
            const id = opcao.querySelector('input').value;
            const ponto = pontos[id];
            const compativel = cesta.every(item => ponto.categorias.includes(item.categoria) &&
                !(id === 'graacc' && item.categoria === 'livros' && item.nome === 'Didáticos'));
            const texto = opcao.querySelector('.distancia-entrega');
            const distancia = origem ? distanciaKm(origem.geometry.coordinates, ponto.coordenadas) : null;
            texto.textContent = origem ? 'Aproximadamente ' + distancia.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' km em linha reta' : '';
            if (!compativel) texto.textContent += (origem ? ' · ' : '') + 'Não aceita todos os itens da cesta.';
            opcao.classList.remove('entrega-recomendada');
            if (origem && compativel && (!maisProximo || distancia < maisProximo.distancia)) {
                maisProximo = { opcao, distancia };
            }
        });
        if (!origem) {
            sugestao.textContent = '';
        } else if (maisProximo) {
            maisProximo.opcao.classList.add('entrega-recomendada');
            const nome = maisProximo.opcao.querySelector('strong').textContent;
            sugestao.textContent = 'Mais próximo pela estimativa entre os pontos cadastrados' +
                (cesta.length ? ' compatíveis com sua cesta' : '') + ': ' + nome + '. Selecione este ou outro local abaixo.';
            const selo = maisProximo.opcao.querySelector('.distancia-entrega');
            selo.textContent = 'Sugestão de proximidade · ' + selo.textContent;
        } else {
            sugestao.textContent = 'Nenhum ponto cadastrado aceita todos os itens da cesta. Você pode dividir a doação entre locais; confira as restrições de cada um.';
        }
        atualizarRota();
    }

    function invalidarBusca() {
        versao++;
        requisicao?.abort();
        requisicao = null;
        origem = null;
        Entrega.salvar({ origem: null });
        resultados.replaceChildren();
        status.textContent = '';
        botao.disabled = false;
        form.setAttribute('aria-busy', 'false');
        atualizarDistancias();
    }

    function nomeEndereco(item) {
        const p = item.properties;
        return [...new Set([p.name, p.street, p.housenumber, p.district, p.city, p.state, p.postcode].filter(Boolean))].join(', ');
    }

    form.addEventListener('submit', async evento => {
        evento.preventDefault();
        invalidarBusca();
        const endereco = campo.value.trim();
        if (endereco.length < 5) {
            status.textContent = 'Informe a rua, o número, a cidade e o estado.';
            campo.focus();
            return;
        }
        const atual = versao;
        const controle = new AbortController();
        requisicao = controle;
        const tempo = setTimeout(() => controle.abort(), 15000);
        botao.disabled = true;
        form.setAttribute('aria-busy', 'true');
        status.textContent = 'Buscando endereço…';
        try {
            const url = new URL('https://photon.komoot.io/api/');
            url.search = new URLSearchParams({ q: endereco, limit: '5', countrycode: 'BR' });
            const resposta = await fetch(url, { signal: controle.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
            if (!resposta.ok) throw new Error('servico');
            const dados = await resposta.json();
            if (!Array.isArray(dados.features)) throw new Error('resposta');
            if (atual !== versao) return;
            const vistos = new Set();
            const enderecos = dados.features.filter(item => {
                const coords = item.geometry?.coordinates;
                if (item.properties?.countrycode?.toUpperCase() !== 'BR' || item.geometry?.type !== 'Point' ||
                    !Array.isArray(coords) || coords.length !== 2 || !coords.every(Number.isFinite) ||
                    Math.abs(coords[0]) > 180 || Math.abs(coords[1]) > 90 || !nomeEndereco(item)) return false;
                const chave = nomeEndereco(item) + coords.join(',');
                if (vistos.has(chave)) return false;
                vistos.add(chave);
                return true;
            });
            status.textContent = enderecos.length ? 'Confirme o endereço de referência. Se nenhum corresponder, ajuste a busca incluindo bairro e cidade.' : 'Nenhum endereço encontrado. Confira a escrita e inclua rua, bairro, cidade e estado.';
            enderecos.forEach(item => {
                const opcao = document.createElement('button');
                opcao.type = 'button';
                const nome = nomeEndereco(item);
                const aproximado = !item.properties.housenumber;
                opcao.textContent = nome + (aproximado ? ' — localização aproximada, sem número' : '');
                opcao.addEventListener('click', () => {
                    if (atual !== versao) return;
                    origem = item;
                    Entrega.salvar({ origem });
                    resultados.replaceChildren();
                    status.textContent = 'Endereço confirmado: ' + nome + (aproximado ? '. Usaremos uma referência aproximada da região, pois o número não foi encontrado.' : '.');
                    atualizarDistancias();
                });
                resultados.append(opcao);
            });
        } catch (erro) {
            if (atual === versao) status.textContent = erro.name === 'AbortError' ?
                'A busca demorou demais. Tente novamente ou escolha um local de entrega manualmente.' :
                'Não foi possível consultar o endereço. Verifique sua conexão e tente novamente. Você também pode escolher um local manualmente.';
        } finally {
            clearTimeout(tempo);
            if (atual === versao) {
                requisicao = null;
                botao.disabled = false;
                form.setAttribute('aria-busy', 'false');
            }
        }
    });

    opcoes.forEach(opcao => {
        const distancia = document.createElement('small');
        distancia.className = 'distancia-entrega';
        opcao.querySelector('span').append(distancia);
        opcao.querySelector('input').addEventListener('change', atualizarRota);
    });
    const localUrl = new URLSearchParams(window.location.search).get('local');
    const localInicial = Object.hasOwn(pontos, localUrl) ? localUrl : Entrega.ler().local;
    opcoes.forEach(opcao => { opcao.querySelector('input').checked = opcao.querySelector('input').value === localInicial; });
    if (origem) {
        campo.value = nomeEndereco(origem);
        status.textContent = 'Endereço de referência mantido nesta aba: ' + nomeEndereco(origem) + '. Você pode alterá-lo acima.';
    }
    document.addEventListener('doacao-reiniciada', () => {
        opcoes.forEach(opcao => { opcao.querySelector('input').checked = false; });
        campo.value = '';
        document.querySelector('#resumo-entrega').textContent = '';
        invalidarBusca();
    });
    campo.addEventListener('input', invalidarBusca);
    document.addEventListener('cesta-atualizada', atualizarDistancias);
    atualizarDistancias();
})();
