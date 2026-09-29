import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Script from "next/script";

export const metadata = { title: "Quero doar - ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/quero-doar" />

    <main>
        <section className="secao">
            <section className="container">
                <header className="titulo-secao">
                    <span>Doação consciente</span>
                    <h1>O que você quer doar?</h1>
                    <p>Escolha uma categoria para conhecer os itens que você pode doar.</p>
                </header>

                <p id="mensagem-nova-doacao" tabIndex="-1" className="mensagem-nova-doacao" role="status" hidden></p>

                <section className="escolha-doacao" aria-label="Categorias de doação" hidden>
                    <fieldset className="categorias-doacao">
                        <legend>Escolha uma categoria</legend>
                        <button type="button" data-categoria="roupas" aria-pressed="true" aria-controls="tipos-doacao"><span aria-hidden="true">👕</span> Roupas</button>
                        <button type="button" data-categoria="alimentos" aria-pressed="false" aria-controls="tipos-doacao"><span aria-hidden="true">🥫</span> Alimentos</button>
                        <button type="button" data-categoria="livros" aria-pressed="false" aria-controls="tipos-doacao"><span aria-hidden="true">📚</span> Livros</button>
                        <button type="button" data-categoria="brinquedos" aria-pressed="false" aria-controls="tipos-doacao"><span aria-hidden="true">🧸</span> Brinquedos</button>
                    </fieldset>
                    <section id="tipos-doacao" aria-live="polite" aria-atomic="true" aria-labelledby="titulo-tipos">
                        <h2 id="titulo-tipos"></h2>
                        <p id="dica-doacao"></p>
                        <ul className="lista-tipos" id="lista-tipos"></ul>
                    </section>
                    <section className="cesta-doacao" aria-labelledby="titulo-cesta">
                        <header className="cesta-cabecalho">
                            <span className="cesta-icone" aria-hidden="true">🧺</span>
                            <div>
                                <h2 id="titulo-cesta">Sua cesta de doações</h2>
                                <p>Confira os itens antes de encontrar um ponto de entrega.</p>
                            </div>
                        </header>
                        <div id="cesta-vazia" className="cesta-vazia">
                            <span aria-hidden="true">＋</span>
                            <p>Você ainda não escolheu nenhum item.</p>
                            <small>Use os botões acima para montar sua doação.</small>
                        </div>
                        <ul id="itens-cesta" aria-live="polite"></ul>
                        <div className="cesta-resumo" hidden>
                            <div>
                                <span>Total da cesta</span>
                                <strong id="total-cesta"></strong>
                            </div>
                            <button id="limpar-cesta" type="button"><span aria-hidden="true">↻</span> Esvaziar cesta</button>
                        </div>
                    </section>
                    <section className="busca-endereco" aria-labelledby="titulo-endereco">
                        <h2 id="titulo-endereco">Onde você está?</h2>
                        <p>Informe seu endereço para encontrar um ponto de doação perto de você.</p>
                        <form className="campos-endereco" id="form-endereco">
                            <label htmlFor="endereco-doador">Seu endereço</label>
                            <input id="endereco-doador" type="text" autoComplete="street-address" placeholder="Ex.: Rua Vergueiro, 1000, São Paulo, SP" required minLength="5" maxLength="200" aria-describedby="ajuda-endereco" />
                            <small id="ajuda-endereco">Inclua rua, número, cidade e estado. Ao buscar, o endereço é enviado ao serviço de mapas Photon. O endereço confirmado é mantido temporariamente nesta aba para usar a mesma origem em Locais e nas rotas. Apague o campo para removê-lo.</small>
                            <button className="botao botao-principal" type="submit">Encontrar ponto mais próximo</button>
                        </form>
                        <p id="status-endereco" role="status" aria-live="polite"></p>
                        <div id="enderecos-encontrados" aria-label="Endereços encontrados"></div>
                    </section>
                    <fieldset className="escolha-entrega" id="escolha-entrega">
                        <legend>Escolha o local de entrega</legend>
                        <p>Selecione onde você prefere levar sua doação. Confira os itens aceitos antes de escolher.</p>
                        <div className="opcoes-entrega">
                            <label className="opcao-entrega">
                                <input type="radio" name="local-entrega" value="fundo-social" />
                                <span>
                                    <strong>Fundo Social de São Paulo</strong>
                                    <span>Av. Marechal Mário Guedes, 301 — Jaguaré</span>
                                    <small>Roupas, alimentos e brinquedos</small>
                                </span>
                            </label>
                            <label className="opcao-entrega">
                                <input type="radio" name="local-entrega" value="graacc" />
                                <span>
                                    <strong>Bazar Boa Escolha — GRAACC</strong>
                                    <span>Rua Pedro de Toledo, 276 — Vila Clementino</span>
                                    <small>Roupas, livros e brinquedos. Não aceita livros didáticos nem alimentos avulsos.</small>
                                </span>
                            </label>
                            <label className="opcao-entrega">
                                <input type="radio" name="local-entrega" value="aba-holiness" />
                                <span>
                                    <strong>Instituto Aba Holiness</strong>
                                    <span>Rua Alayde de Souza Costa, 170 — Itaquera</span>
                                    <small>Roupas e brinquedos · Entrega com agendamento</small>
                                </span>
                            </label>
                        </div>
                        <p id="sugestao-entrega" role="status" aria-live="polite"></p>
                        <p className="entrega-observacao">Todos os locais ficam em São Paulo (SP). Confirme a entrega diretamente com a instituição.</p>
                        <p className="entrega-observacao">A proximidade é uma estimativa em linha reta, usando referências das ruas dos pontos de entrega, não o número exato. A ordem pode variar no trajeto real. Dados: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>.</p>
                        <div id="entrega-selecionada" hidden>
                            <p id="resumo-entrega" role="status"></p>
                            <a className="botao botao-principal" id="rota-entrega" target="_blank" rel="noopener noreferrer">Ver rota no Google Maps</a>
                        </div>
                    </fieldset>
                    <a className="botao botao-principal" id="ver-locais" href="/locais">Encontrar pontos de doação</a>
                    <div className="finalizar-doacao">
                        <button className="botao botao-principal" id="doar" type="button" aria-describedby="ajuda-doar">DOAR</button>
                        <p id="ajuda-doar">Limpa a cesta, o endereço e o local escolhido para começar outra doação. A entrega deve ser combinada com a instituição.</p>
                    </div>
                </section>
                <noscript><p className="aviso">Ative o JavaScript para explorar os tipos de doação. As orientações continuam disponíveis abaixo.</p></noscript>

                <section className="grade-orientacoes">
                    <article className="orientacao-card">
                        <span className="categoria">Roupas</span>
                        <h2>Separe peças limpas</h2>
                        <p>Doe roupas em bom estado e organize-as por tipo ou tamanho.</p>
                    </article>
                    <article className="orientacao-card">
                        <span className="categoria">Alimentos</span>
                        <h2>Confira a validade</h2>
                        <p>Não doe embalagens abertas, vencidas ou danificadas.</p>
                    </article>
                    <article className="orientacao-card">
                        <span className="categoria">Livros</span>
                        <h2>Verifique as condições</h2>
                        <p>Os livros devem estar completos e em condições de leitura.</p>
                    </article>
                    <article className="orientacao-card">
                        <span className="categoria">Brinquedos</span>
                        <h2>Priorize a segurança</h2>
                        <p>Doe brinquedos limpos, completos e sem peças perigosas.</p>
                    </article>
                </section>
            </section>
        </section>
    </main>

    <Footer />

<Script src="/scripts/quero-doar.js" strategy="afterInteractive" />

</>);
}
