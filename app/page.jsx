import Header from "../components/Header";
import Footer from "../components/Footer";
import Script from "next/script";

export const metadata = { title: "ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/" />

    <main>
        <section className="hero">
            <section className="container hero-grid">
                <section className="hero-texto">
                    <span className="selo">Projeto extensionista</span>
                    <h1>Doe o que você não usa. Ajude quem precisa.</h1>
                    <p>O ConectaDoação aproxima pessoas interessadas em doar de instituições e iniciativas sociais.</p>

                    <nav className="hero-acoes" aria-label="Ações de doação">
                        <a className="botao botao-principal" href="/locais">Encontrar locais</a>
                        <a className="botao botao-secundario" href="/quero-doar">Quero doar</a>
                    </nav>

                    <ul className="hero-dados" aria-label="O projeto em números">
                        <li>
                            <strong>4</strong>
                            <span>categorias</span>
                        </li>
                        <li>
                            <strong>4</strong>
                            <span>opções em São Paulo</span>
                        </li>
                        <li>
                            <strong>100%</strong>
                            <span>gratuito</span>
                        </li>
                    </ul>
                </section>

                <section className="hero-card">
                    <p className="icone-grande" aria-hidden="true">❤</p>
                    <h2>Uma pequena ação pode gerar um grande impacto.</h2>
                    <p>Separe itens em bom estado e encontre uma categoria de doação.</p>
                </section>
            </section>
        </section>

        <section className="secao escolha-inicio" id="escolha-inicio" hidden>
            <div className="container">
                <header className="titulo-secao">
                    <span>Comece por aqui</span>
                    <h2>O que você pretende doar?</h2>
                    <p>Escolha uma categoria para ver uma orientação e montar sua cesta.</p>
                </header>
                <div className="categorias-inicio" role="group" aria-label="Tipos de doação">
                    <button type="button" data-categoria="roupas" aria-pressed="true">👕 Roupas</button>
                    <button type="button" data-categoria="alimentos" aria-pressed="false">🥫 Alimentos</button>
                    <button type="button" data-categoria="livros" aria-pressed="false">📚 Livros</button>
                    <button type="button" data-categoria="brinquedos" aria-pressed="false">🧸 Brinquedos</button>
                </div>
                <div className="orientacao-inicio" aria-live="polite">
                    <h3 id="categoria-escolhida"></h3>
                    <p id="dica-inicio"></p>
                    <a className="botao botao-principal" id="continuar-doacao" href="/quero-doar">Escolher itens para doar</a>
                </div>
            </div>
        </section>
    </main>

    <Footer />

<Script src="/scripts/index.js" strategy="afterInteractive" />

</>);
}
