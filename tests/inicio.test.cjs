const { readFileSync } = require('node:fs');
const path = require('node:path');
const { runInNewContext } = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const inicio = readFileSync(path.join(root, 'js/inicio.js'), 'utf8');
const home = readFileSync(path.join(root, 'app/page.jsx'), 'utf8');
const categorias = ['roupas', 'alimentos', 'livros', 'brinquedos'];

test('a página inicial preserva os pontos de integração da escolha de categoria', () => {
    for (const id of ['escolha-inicio', 'categoria-escolhida', 'dica-inicio', 'continuar-doacao']) {
        assert.match(home, new RegExp('id=["\\\']' + id + '["\\\']'));
    }
    assert.match(home, /src=["']\/scripts\/index\.js["']/);
    assert.match(home, /aria-live=["']polite["']/);
    assert.match(home, /href=["']\/quero-doar["']/);
});

test('selecionar cada categoria atualiza orientação, destino e aria-pressed', () => {
    const secao = { hidden: true };
    const titulo = {};
    const dica = {};
    const link = {};
    const elementos = {
        '#escolha-inicio': secao,
        '#categoria-escolhida': titulo,
        '#dica-inicio': dica,
        '#continuar-doacao': link,
    };
    const botoes = categorias.map(categoria => ({
        dataset: { categoria },
        attributes: {},
        setAttribute(nome, valor) { this.attributes[nome] = String(valor); },
        addEventListener(evento, acao) { if (evento === 'click') this.click = acao; },
    }));

    runInNewContext(inicio, {
        document: {
            querySelector: selector => elementos[selector],
            querySelectorAll: selector => selector === '[data-categoria]' ? botoes : [],
        },
    });

    assert.equal(secao.hidden, false);
    assert.equal(titulo.textContent, 'Roupas');
    for (const [indice, botao] of botoes.entries()) {
        botao.click();
        assert.equal(link.href, '/quero-doar?categoria=' + categorias[indice]);
        assert.ok(titulo.textContent.length > 0 && dica.textContent.length > 0);
        assert.deepEqual(botoes.map((item) => item.attributes['aria-pressed']),
            categorias.map((_, i) => String(i === indice)));
    }
});
