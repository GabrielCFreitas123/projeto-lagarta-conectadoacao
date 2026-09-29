import '../css/style.css';

export const metadata = {
  title: 'ConectaDoação',
  description: 'Projeto ConectaDoação — encontre locais e organize suas doações.',
};

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
