const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// DOM mínimo para exercitar eventos e requisições sem dependências externas.
class Elemento {
    constructor(texto = '') {
        this.textContent = texto;
        this.children = [];
        this.events = {};
        this.attributes = {};
        this.selectors = {};
        const classes = new Set();
        this.classList = { add: v => classes.add(v), remove: v => classes.delete(v), contains: v => classes.has(v) };
    }
    addEventListener(nome, callback) { this.events[nome] = callback; }
    querySelector(seletor) {
        return this.selectors[seletor] || this.children.find(item => '.' + item.className === seletor);
    }
    append(item) { this.children.push(item); }
    replaceChildren(...itens) { this.children = itens; }
    setAttribute(nome, valor) { this.attributes[nome] = valor; }
    removeAttribute(nome) { delete this[nome]; }
    focus() {}
}

function preparar(fetch, pesquisa = '', armazenamento = new Map()) {
    const elementos = {};
    for (const id of ['form-endereco', 'endereco-doador', 'status-endereco', 'enderecos-encontrados', 'sugestao-entrega', 'entrega-selecionada', 'rota-entrega', 'resumo-entrega']) elementos['#' + id] = new Elemento();
    elementos['#form-endereco'].selectors.button = new Elemento();
    const opcoes = ['fundo-social', 'graacc', 'aba-holiness'].map(id => {
        const opcao = new Elemento();
        const radio = new Elemento(); radio.value = id; radio.closest = () => opcao;
        const span = new Elemento();
        opcao.selectors = { input: radio, strong: new Elemento(id), span };
        const buscar = opcao.querySelector.bind(opcao);
        opcao.querySelector = seletor => buscar(seletor) || span.querySelector(seletor);
        return opcao;
    });
    const eventos = {};
    const document = {
        querySelector: s => s.endsWith(':checked') ? opcoes.map(o => o.selectors.input).find(r => r.checked) : elementos[s],
        querySelectorAll: () => opcoes,
        createElement: () => new Elemento(),
        addEventListener: (nome, callback) => { eventos[nome] = callback; }
    };
    const contexto = { document, cesta: [], URL, URLSearchParams, AbortController, setTimeout, clearTimeout, fetch,
        window: { location: {search: pesquisa} },
        sessionStorage: { getItem: chave => armazenamento.get(chave) || null, setItem: (chave, valor) => armazenamento.set(chave, valor) }
    };
    vm.createContext(contexto);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/entrega.js'), 'utf8'), contexto);
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../js/endereco.js'), 'utf8'), contexto);
    return {
        elementos, opcoes, contexto,
        buscar: async () => { elementos['#endereco-doador'].value = 'Rua Vergueiro, 1000, São Paulo'; await elementos['#form-endereco'].events.submit({preventDefault(){}}); },
        reiniciar: () => { contexto.cesta = []; vm.runInContext('Entrega.salvar({local:null, origem:null})', contexto); eventos['doacao-reiniciada'](); },
        confirmar: () => elementos['#enderecos-encontrados'].children[0].events.click(),
        editar: () => elementos['#endereco-doador'].events.input(),
        cesta: itens => { contexto.cesta = itens; eventos['cesta-atualizada'](); },
        escolher: id => { opcoes.forEach(o => { o.selectors.input.checked = o.selectors.input.value === id; }); opcoes.find(o => o.selectors.input.value === id).selectors.input.events.change(); }
    };
}
const endereco = { properties: {countrycode:'BR', street:'Rua Vergueiro', housenumber:'1000', city:'São Paulo'}, geometry:{type:'Point', coordinates:[-46.6401984,-23.5706417]} };
const resposta = (features = [endereco]) => ({ok:true, json:async () => ({features})});

test('confirma endereço, sugere proximidade e permite escolher outro destino', async () => {
    let pedidos = 0;
    const tela = preparar(async url => { pedidos++; assert.equal(url.searchParams.get('countrycode'), 'BR'); return resposta(); });
    await tela.buscar();
    assert.equal(pedidos, 1);
    assert.equal(tela.elementos['#sugestao-entrega'].textContent, '');
    tela.confirmar();
    assert.match(tela.elementos['#sugestao-entrega'].textContent, /graacc/);
    assert.match(tela.opcoes[1].querySelector('.distancia-entrega').textContent, /3,1 km/);
    tela.escolher('aba-holiness');
    const url = new URL(tela.elementos['#rota-entrega'].href);
    assert.match(url.searchParams.get('destination'), /Alayde/);
    assert.equal(url.searchParams.get('origin'), '-23.5706417,-46.6401984');
    tela.editar();
    assert.equal(pedidos, 1);
    assert.equal(new URL(tela.elementos['#rota-entrega'].href).searchParams.has('origin'), false);
    assert.equal(tela.elementos['#sugestao-entrega'].textContent, '');
});

test('cesta altera recomendação e respeita restrições sem trocar seleção manual', async () => {
    const tela = preparar(async () => resposta());
    await tela.buscar(); tela.confirmar(); tela.escolher('aba-holiness');
    tela.cesta([{categoria:'alimentos',nome:'Arroz'}]);
    assert.match(tela.elementos['#sugestao-entrega'].textContent, /fundo-social/);
    assert.equal(tela.opcoes[2].selectors.input.checked, true);
    tela.cesta([{categoria:'livros',nome:'Didáticos'}]);
    assert.match(tela.elementos['#sugestao-entrega'].textContent, /Nenhum ponto/);
});

test('resultados duplicados, inválidos e de outros países são descartados', async () => {
    const tela = preparar(async () => resposta([endereco, endereco, {properties:{countrycode:'US'},geometry:endereco.geometry}, {properties:endereco.properties,geometry:{type:'Point',coordinates:[999,999]}}]));
    await tela.buscar();
    assert.equal(tela.elementos['#enderecos-encontrados'].children.length, 1);
});

test('endereço sem número é apresentado como aproximado', async () => {
    const item = structuredClone(endereco); delete item.properties.housenumber;
    const tela = preparar(async () => resposta([item]));
    await tela.buscar();
    assert.match(tela.elementos['#enderecos-encontrados'].children[0].textContent, /sem número/);
    tela.confirmar();
    assert.match(tela.elementos['#status-endereco'].textContent, /aproximada/);
});

test('sem resultados e erro de rede mantêm opção manual', async () => {
    for (const fetch of [async () => resposta([]), async () => {throw new Error('offline');}, async () => ({ok:false})]) {
        const tela = preparar(fetch);
        await tela.buscar();
        assert.match(tela.elementos['#status-endereco'].textContent, /Nenhum endereço|Não foi possível/);
        assert.equal(tela.elementos['#form-endereco'].selectors.button.disabled, false);
        tela.escolher('graacc');
        assert.match(tela.elementos['#rota-entrega'].href, /maps/);
    }
});

test('resposta antiga não reaparece depois de editar endereço', async () => {
    let concluir;
    const tela = preparar(() => new Promise(resolve => {concluir = resolve;}));
    const pendente = tela.buscar();
    tela.editar();
    concluir(resposta()); await pendente;
    assert.equal(tela.elementos['#enderecos-encontrados'].children.length, 0);
    assert.equal(tela.elementos['#status-endereco'].textContent, '');
});


test('Locais abre Quero doar com destino selecionado e origem da mesma aba', async () => {
    const armazenamento = new Map();
    const primeira = preparar(async () => resposta(), '', armazenamento);
    await primeira.buscar(); primeira.confirmar(); primeira.escolher('graacc');
    const segunda = preparar(async () => resposta(), '?local=fundo-social', armazenamento);
    assert.equal(segunda.opcoes[0].selectors.input.checked, true);
    const url = new URL(segunda.elementos['#rota-entrega'].href);
    assert.match(url.searchParams.get('destination'), /Marechal/);
    assert.equal(url.searchParams.get('origin'), '-23.5706417,-46.6401984');
    assert.match(segunda.elementos['#endereco-doador'].value, /Vergueiro/);
    segunda.editar();
    const terceira = preparar(async () => resposta(), '', armazenamento);
    assert.equal(new URL(terceira.elementos['#rota-entrega'].href).searchParams.has('origin'), false);
});

test('destino desconhecido na URL não vira rota e não quebra a página', () => {
    const tela = preparar(async () => resposta(), '?local=__proto__');
    assert.equal(tela.elementos['#entrega-selecionada'].hidden, true);
    assert.equal(tela.elementos['#rota-entrega'].href, undefined);
});

test('destinos e links de Locais usam os mesmos identificadores e endereços', () => {
    const tela = preparar(async () => resposta());
    const html = fs.readFileSync(path.join(__dirname, '../app/locais/page.jsx'), 'utf8');
    const cards = [...html.matchAll(/<article[^>]*data-ponto="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.equal(cards.length, 3);
    cards.forEach(([, id, card]) => {
        assert(card.includes('/quero-doar?local=' + id + '#escolha-entrega'));
        const rotaHtml = new URL(card.match(/className="rota-local" href="([^"]+)"/)[1].replaceAll('&amp;', '&'));
        const rotaJs = new URL(vm.runInContext('Entrega.urlRota(' + JSON.stringify(id) + ')', tela.contexto));
        assert.equal(rotaHtml.searchParams.get('destination'), rotaJs.searchParams.get('destination'));
    });
});


test('reiniciar doação limpa endereço, destino, rota e buscas pendentes', async () => {
    const armazenamento = new Map();
    const tela = preparar(async () => resposta(), '?local=graacc', armazenamento);
    await tela.buscar(); tela.confirmar();
    tela.reiniciar();
    assert.equal(tela.elementos['#endereco-doador'].value, '');
    assert(tela.opcoes.every(opcao => !opcao.selectors.input.checked));
    assert.equal(tela.elementos['#entrega-selecionada'].hidden, true);
    assert.equal(tela.elementos['#rota-entrega'].href, undefined);
    assert.equal(tela.elementos['#sugestao-entrega'].textContent, '');
    assert.equal(vm.runInContext('Entrega.ler().origem', tela.contexto), null);
    assert.equal(vm.runInContext('Entrega.ler().local', tela.contexto), null);

    let concluir;
    tela.contexto.fetch = () => new Promise(resolve => {concluir = resolve;});
    const pendente = tela.buscar();
    tela.reiniciar();
    concluir(resposta()); await pendente;
    assert.equal(tela.elementos['#enderecos-encontrados'].children.length, 0);
    assert.equal(tela.elementos['#status-endereco'].textContent, '');
});
