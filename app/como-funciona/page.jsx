import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "Como funciona - ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/como-funciona" />

    <main>
        <section className="secao">
            <section className="container">
                <header className="titulo-secao">
                    <span>Passo a passo</span>
                    <h1>Como funciona?</h1>
                    <p>Em poucos passos, você encontra uma forma simples de contribuir.</p>
                </header>

                <section className="passos">
                    <article className="passo">
                        <span className="numero">1</span>
                        <h2>Escolha o que deseja doar</h2>
                        <p>Roupas, alimentos, livros ou brinquedos.</p>
                    </article>
                    <article className="passo">
                        <span className="numero">2</span>
                        <h2>Consulte os locais</h2>
                        <p>Veja quais pontos recebem o tipo de item escolhido.</p>
                    </article>
                    <article className="passo">
                        <span className="numero">3</span>
                        <h2>Entre em contato</h2>
                        <p>Confirme os detalhes antes de levar sua doação.</p>
                    </article>
                </section>
            </section>
        </section>
    </main>

    <Footer />

</>);
}
