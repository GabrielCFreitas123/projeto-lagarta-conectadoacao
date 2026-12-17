import Header from "../components/Header";
import Footer from "../components/Footer";
import Script from "next/script";

export const metadata = { title: "ConectaDoação" };

const categorias = [
  { id: "roupas", nome: "Roupas", icone: "👕" },
  { id: "alimentos", nome: "Alimentos", icone: "🥫" },
  { id: "livros", nome: "Livros", icone: "📚" },
  { id: "brinquedos", nome: "Brinquedos", icone: "🧸" },
];

export default function Page() {
  return (
    <>
      <Header current="/" />

      <main className="inicio">
        <section className="hero" aria-labelledby="titulo-inicio">
          <div className="container hero-grid">
            <div className="hero-texto">
              <span className="selo">Projeto extensionista</span>
              <h1 id="titulo-inicio">
                Doe o que você não usa. <span>Ajude quem precisa.</span>
              </h1>
              <p>
                O ConectaDoação aproxima pessoas interessadas em doar de
                instituições e iniciativas sociais.
              </p>

              <nav className="hero-acoes" aria-label="Ações de doação">
                <a className="botao botao-principal" href="/quero-doar">
                  Quero doar <span aria-hidden="true">→</span>
                </a>
                <a className="botao botao-secundario" href="/locais">
                  Encontrar locais
                </a>
              </nav>

              <ul className="hero-dados" aria-label="O projeto em números">
                <li><strong>4</strong><span>categorias</span></li>
                <li><strong>4</strong><span>opções em São Paulo</span></li>
                <li><strong>100%</strong><span>gratuito</span></li>
              </ul>
            </div>

            <div className="hero-card">
              <span className="hero-card-selo">Guia rápido</span>
              <h2>Da separação à entrega</h2>
              <ol className="hero-passos">
                <li>
                  <span className="hero-passo-numero" aria-hidden="true">01</span>
                  <div><strong>Separe os itens</strong><span>Escolha o que está em bom estado.</span></div>
                </li>
                <li>
                  <span className="hero-passo-numero" aria-hidden="true">02</span>
                  <div><strong>Monte sua cesta</strong><span>Selecione os itens que pretende doar.</span></div>
                </li>
                <li>
                  <span className="hero-passo-numero" aria-hidden="true">03</span>
                  <div><strong>Encontre um local</strong><span>Consulte as orientações antes da entrega.</span></div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="secao escolha-inicio" id="escolha-inicio" aria-labelledby="titulo-categorias" hidden>
          <div className="container">
            <header className="titulo-secao">
              <span>Comece por aqui</span>
              <h2 id="titulo-categorias">O que você pretende doar?</h2>
              <p>Escolha uma categoria para ver uma orientação e montar sua cesta.</p>
            </header>
            <div className="categorias-inicio" role="group" aria-label="Tipos de doação">
              {categorias.map(({ id, nome, icone }) => (
                <button key={id} type="button" data-categoria={id} aria-pressed={id === "roupas"}>
                  <span className="categoria-inicio-icone" aria-hidden="true">{icone}</span>
                  <span>{nome}</span>
                  <span className="categoria-inicio-marca" aria-hidden="true">✓</span>
                </button>
              ))}
            </div>
            <div className="orientacao-inicio">
              <div aria-live="polite" aria-atomic="true">
                <h3 id="categoria-escolhida"></h3>
                <p id="dica-inicio"></p>
              </div>
              <a className="botao botao-principal" id="continuar-doacao" href="/quero-doar">
                Escolher itens para doar <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Script src="/scripts/index.js" strategy="afterInteractive" />
    </>
  );
}
