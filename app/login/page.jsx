import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Script from "next/script";

export const metadata = { title: "Entrar - ConectaDoação" };

export default function Page() {
  return (<>

    <Header current="/login" />

    <main className="pagina-login">
        <section className="login-card" aria-labelledby="titulo-login">
            <span className="login-icone" aria-hidden="true">👤</span>
            <header>
                <span className="categoria">Área do doador</span>
                <h1 id="titulo-login">Que bom ter você aqui!</h1>
                <p>Entre para continuar ajudando quem precisa.</p>
            </header>

            <form id="form-login">
                <div className="campo-login">
                    <label htmlFor="email">E-mail</label>
                    <input id="email" name="email" type="email" placeholder="seuemail@exemplo.com" autoComplete="email" required />
                </div>

                <div className="campo-login">
                    <label htmlFor="senha">Senha</label>
                    <input id="senha" name="senha" type="password" placeholder="Digite sua senha" autoComplete="current-password" minLength="6" required />
                </div>

                <button className="botao botao-principal login-botao" type="submit">Entrar</button>
                <p id="mensagem-login" className="mensagem-login" role="status" aria-live="polite"></p>
            </form>

            <p className="login-ajuda">Ainda não tem uma conta? <a href="/quero-doar">Comece uma doação</a></p>
        </section>
    </main>

    <Footer />

<Script src="/scripts/login.js" strategy="afterInteractive" />

</>);
}
