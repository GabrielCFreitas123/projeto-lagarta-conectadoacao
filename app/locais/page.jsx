import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Script from "next/script";

export const metadata = { title: "Locais - ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/locais" />

    <main>
        <section className="secao secao-clara">
            <section className="container">
                <header className="titulo-secao">
                    <span>Pontos de doação</span>
                    <h1>Encontre um ponto de doação</h1>
                    <p>Encontre opções de doação em São Paulo (SP) e confirme os detalhes com a instituição antes de sair.</p>
                </header>

                <section className="resumo-doacao" id="resumo-doacao" aria-labelledby="titulo-resumo-doacao" hidden>
                    <h2 id="titulo-resumo-doacao">Itens da sua cesta</h2>
                    <ul id="resumo-itens"></ul>
                    <a href="/quero-doar">Alterar minha cesta</a>
                </section>

                <div className="filtros-locais" hidden>
                    <div className="filtro-campo">
                        <label htmlFor="busca-local">Buscar local ou item</label>
                        <input id="busca-local" type="search" placeholder="Ex.: livros, agasalhos" />
                    </div>
                    <div className="filtro-campo">
                        <label htmlFor="categoria-local">Tipo de doação</label>
                        <select id="categoria-local">
                            <option value="">Todos os tipos</option>
                            <option value="roupas">Roupas</option>
                            <option value="alimentos">Alimentos</option>
                            <option value="livros">Livros</option>
                            <option value="brinquedos">Brinquedos</option>
                        </select>
                    </div>
                    <div className="filtro-campo">
                        <label htmlFor="regiao-local">Bairro ou coleta</label>
                        <select id="regiao-local">
                            <option value="">Todas as opções</option>
                            <option value="jaguare">Jaguaré</option>
                            <option value="vila-clementino">Vila Clementino</option>
                            <option value="itaquera">Itaquera</option>
                            <option value="retirada">Retirada agendada</option>
                        </select>
                    </div>
                </div>
                <p id="resultado-locais" className="resultado-locais" role="status" aria-live="polite" hidden></p>

                <p id="origem-locais" className="entrega-observacao" hidden></p>
                <section className="grade-locais">
                    <article className="local-card" data-categorias="roupas alimentos brinquedos" data-regiao="jaguare" data-ponto="fundo-social">
                        <span className="categoria">Roupas · Alimentos · Brinquedos</span>
                        <h2>Fundo Social de São Paulo</h2>
                        <p>Recebe alimentos não perecíveis, roupas e calçados em bom estado e brinquedos.</p>
                        <p className="detalhe"><strong>Entrega:</strong> Av. Marechal Mário Guedes, 301, Jaguaré. Segunda a sexta, das 8h às 16h.</p>
                        <p><strong>Contato:</strong> <a href="tel:+551121936966">(11) 2193-6966</a>. Avise sobre a doação antes de ir.</p>
                        <a className="fonte-local" href="https://www.fundosocial.sp.gov.br/doacoes/" target="_blank" rel="noopener noreferrer">Ver orientações oficiais</a>
                        <div className="acoes-local">
                            <a className="botao botao-principal escolher-local" href="/quero-doar?local=fundo-social#escolha-entrega">Doar neste local</a>
                            <a className="rota-local" href="https://www.google.com/maps/dir/?api=1&amp;destination=Avenida+Marechal+M%C3%A1rio+Guedes%2C+301%2C+Jaguar%C3%A9%2C+S%C3%A3o+Paulo%2C+SP" target="_blank" rel="noopener noreferrer">Ver rota no Google Maps</a>
                        </div>
                    </article>
                    <article className="local-card" data-categorias="roupas livros brinquedos" data-regiao="vila-clementino" data-ponto="graacc">
                        <span className="categoria">Roupas · Livros · Brinquedos</span>
                        <h2>Bazar Boa Escolha — GRAACC</h2>
                        <p>Recebe roupas, brinquedos e livros em excelente estado. Não aceita livros didáticos nem alimentos avulsos.</p>
                        <p className="detalhe"><strong>Entrega:</strong> Rua Pedro de Toledo, 276, Vila Clementino. Segunda a sexta, das 8h às 17h.</p>
                        <p><strong>Contato:</strong> <a href="tel:+551150808514">(11) 5080-8514</a>.</p>
                        <a className="fonte-local" href="https://graacc.org.br/bazar/" target="_blank" rel="noopener noreferrer">Ver orientações oficiais</a>
                        <div className="acoes-local">
                            <a className="botao botao-principal escolher-local" href="/quero-doar?local=graacc#escolha-entrega">Doar neste local</a>
                            <a className="rota-local" href="https://www.google.com/maps/dir/?api=1&amp;destination=Rua+Pedro+de+Toledo%2C+276%2C+Vila+Clementino%2C+S%C3%A3o+Paulo%2C+SP" target="_blank" rel="noopener noreferrer">Ver rota no Google Maps</a>
                        </div>
                    </article>
                    <article className="local-card" data-categorias="roupas brinquedos" data-regiao="itaquera" data-ponto="aba-holiness">
                        <span className="categoria">Roupas · Brinquedos</span>
                        <h2>Instituto Aba Holiness</h2>
                        <p>Recebe roupas, calçados e brinquedos novos ou usados em bom estado para seus bazares beneficentes.</p>
                        <p className="detalhe"><strong>Entrega com agendamento:</strong> Rua Alayde de Souza Costa, 170, Itaquera.</p>
                        <p><strong>Contato:</strong> <a href="tel:+5511919595327">(11) 91959-5327</a>.</p>
                        <a className="fonte-local" href="https://www.institutoaba.org/participe" target="_blank" rel="noopener noreferrer">Ver orientações oficiais</a>
                        <div className="acoes-local">
                            <a className="botao botao-principal escolher-local" href="/quero-doar?local=aba-holiness#escolha-entrega">Doar neste local</a>
                            <a className="rota-local" href="https://www.google.com/maps/dir/?api=1&amp;destination=Rua+Alayde+de+Souza+Costa%2C+170%2C+Itaquera%2C+S%C3%A3o+Paulo%2C+SP" target="_blank" rel="noopener noreferrer">Ver rota no Google Maps</a>
                        </div>
                    </article>
                    <article className="local-card" data-categorias="roupas livros brinquedos" data-regiao="retirada">
                        <span className="categoria">Roupas · Livros · Brinquedos</span>
                        <h2>Unibes Bazar</h2>
                        <p>Recebe roupas, livros e brinquedos em bom estado. Oferece retirada gratuita agendada na capital e Grande São Paulo.</p>
                        <p className="detalhe"><strong>Agendamento:</strong> segunda a sexta, das 8h às 17h, pelo telefone ou site.</p>
                        <p><strong>Contato:</strong> <a href="tel:+551133117266">(11) 3311-7266</a>.</p>
                        <a className="fonte-local" href="https://unibes.org.br/a-unibes/unibes-bazar/" target="_blank" rel="noopener noreferrer">Agendar e ver orientações oficiais</a>
                    </article>
                </section>

                <p className="aviso">Informações consultadas em setembro de 2026 nas páginas oficiais. Confirme aceitação, horário e forma de entrega antes de levar os itens.</p>
            </section>
        </section>
    </main>

    <Footer />

<Script src="/scripts/locais.js" strategy="afterInteractive" />

</>);
}
