import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "Sobre - ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/sobre" />

    <main>
        <section className="secao sobre pagina-sobre">
            <section className="container sobre-grid">
                <section>
                    <span className="selo">Impacto social</span>
                    <h1>Por que este projeto é extensionista?</h1>
                </section>
                <section className="sobre-texto">
                    <p>O projeto transforma conhecimentos de desenvolvimento web em uma solução útil para a comunidade.</p>
                    <p>A proposta é facilitar o acesso a informações sobre doações e incentivar a participação social.</p>
                    <p>Como o código será publicado no GitHub, outras pessoas poderão estudar, adaptar e melhorar a solução.</p>
                </section>
            </section>
        </section>
    </main>

    <Footer />

</>);
}
