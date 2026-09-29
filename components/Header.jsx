const links = [
  ['/', 'Início'], ['/como-funciona', 'Como funciona'], ['/locais', 'Locais'],
  ['/quero-doar', 'Quero doar'], ['/sobre', 'Sobre'], ['/login', 'Entrar'],
];

export default function Header({ current }) {
  return (
    <header className="topo">
      <a className="logo" href="/">Conecta<span>Doação</span></a>
      <nav className="menu" aria-label="Menu principal">
        {links.map(([href, label]) => (
          <a key={href} href={href} className={href === '/login' ? 'menu-entrar' : undefined}
            aria-current={current === href ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
