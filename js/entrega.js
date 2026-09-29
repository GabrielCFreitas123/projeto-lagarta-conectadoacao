const Entrega = (() => {
    // Referências APROXIMADAS de ruas, consultadas no Photon/OpenStreetMap.
    // Não representam a entrada nem o número exato de cada instituição.
    const pontos = {
        'fundo-social': {
            endereco: 'Avenida Marechal Mário Guedes, 301, Jaguaré, São Paulo, SP',
            coordenadas: [-46.7365628, -23.548477], // OSM way 444290914
            categorias: ['roupas', 'alimentos', 'brinquedos']
        },
        graacc: {
            endereco: 'Rua Pedro de Toledo, 276, Vila Clementino, São Paulo, SP',
            coordenadas: [-46.6370671, -23.5985004], // OSM way 183017562
            categorias: ['roupas', 'livros', 'brinquedos']
        },
        'aba-holiness': {
            endereco: 'Rua Alayde de Souza Costa, 170, Itaquera, São Paulo, SP',
            coordenadas: [-46.4431655, -23.5421975], // OSM way 59432878
            categorias: ['roupas', 'brinquedos']
        }
    };

    const chave = 'conectadoacao-entrega-v1';
    let memoria = {};
    function origemValida(origem) {
        const c = origem?.geometry?.coordinates;
        return origem?.geometry?.type === 'Point' && Array.isArray(c) && c.length === 2 &&
            c.every(Number.isFinite) && Math.abs(c[0]) <= 180 && Math.abs(c[1]) <= 90 &&
            origem.properties && typeof origem.properties === 'object';
    }
    function ler() {
        try { memoria = JSON.parse(sessionStorage.getItem(chave)) || {}; } catch (_) { /* Usa memória se o armazenamento estiver indisponível. */ }
        if (!memoria || typeof memoria !== 'object') memoria = {};
        return {
            local: Object.hasOwn(pontos, memoria.local) ? memoria.local : null,
            origem: origemValida(memoria.origem) ? memoria.origem : null
        };
    }
    function salvar(alteracoes) {
        memoria = { ...ler(), ...alteracoes };
        try { sessionStorage.setItem(chave, JSON.stringify(memoria)); } catch (_) { /* A página continua funcionando sem persistência. */ }
    }
    function urlRota(id, origem = ler().origem) {
        if (!Object.hasOwn(pontos, id)) return '';
        const parametros = new URLSearchParams({ api: '1', destination: pontos[id].endereco });
        if (origemValida(origem)) parametros.set('origin', origem.geometry.coordinates.slice().reverse().join(','));
        return 'https://www.google.com/maps/dir/?' + parametros;
    }
    return { pontos, ler, salvar, urlRota };
})();
