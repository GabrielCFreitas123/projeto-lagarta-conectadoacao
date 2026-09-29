const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function preparar({bloqueado = false, dado = '[{"categoria":"roupas","nome":"Camisetas","quantidade":2}]'} = {}) {
    const nos = new Map();
    const eventos = [];
    function elemento() {
        return { children: [], events: {}, append(...itens) {this.children.push(...itens);}, setAttribute(){},
            addEventListener(nome, callback) {this.events[nome] = callback;},
            focus() {this.focado = true;}, scrollIntoView() {this.visivel = true;},
            set innerHTML(valor) {this.children = [];}, get innerHTML() {return '';} };
    }
    const document = {
        querySelector(id) {if (!nos.has(id)) nos.set(id, elemento()); return nos.get(id);},
        querySelectorAll() {return [];}, createElement: elemento,
        dispatchEvent(evento) {eventos.push(evento.type);}
    };
    const contexto = {
        document, URL, URLSearchParams, CustomEvent: class {constructor(type) {this.type = type;}},
        localStorage: {
            getItem() {if(bloqueado) throw new Error('SecurityError'); return dado;},
            setItem(chave, valor) {if(bloqueado) throw new Error('SecurityError'); dado = valor;}
        },
        Entrega: {salvar(valor) {contexto.entrega = valor;}},
        window: {location: {search:'?local=graacc', href:'http://localhost/quero-doar?local=graacc#escolha-entrega'},
            history: {replaceState(a,b,url) {contexto.url = url;}}}
    };
    vm.createContext(contexto);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/doacoes.js'), 'utf8'), contexto);
    return {nos, contexto, eventos, dado: () => dado};
}

test('DOAR limpa cesta persistida, atualiza interface e permite adicionar nova doação', () => {
    const tela = preparar();
    tela.nos.get('#doar').events.click();
    assert.equal(tela.dado(), '[]');
    assert.equal(tela.nos.get('#itens-cesta').children.length, 0);
    assert.equal(tela.nos.get('#cesta-vazia').hidden, false);
    assert.equal(tela.nos.get('.cesta-resumo').hidden, true);
    assert.equal(tela.nos.get('#mensagem-nova-doacao').hidden, false);
    assert.equal(tela.nos.get('#mensagem-nova-doacao').focado, true);
    assert(tela.eventos.includes('doacao-reiniciada'));
    assert.equal(tela.contexto.url, 'http://localhost/quero-doar');
    assert.equal(tela.contexto.entrega.local, null);
    vm.runInContext("adicionarNaCesta('roupas', 'Camisetas', 1)", tela.contexto);
    assert.equal(JSON.parse(tela.dado())[0].quantidade, 1);
});

test('armazenamento bloqueado ou corrompido não impede usar DOAR', () => {
    for (const config of [{bloqueado:true}, {dado:'{invalid'}, {dado:'{}'}, {dado:'[null]'}]) {
        const tela = preparar(config);
        tela.nos.get('#doar').events.click();
        assert.equal(tela.nos.get('#mensagem-nova-doacao').hidden, false);
        assert.equal(vm.runInContext('cesta.length', tela.contexto), 0);
    }
});
