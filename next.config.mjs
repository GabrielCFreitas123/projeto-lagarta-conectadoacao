const pages = ['como-funciona', 'locais', 'quero-doar', 'sobre', 'login'];

export default {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...pages.map(page => ({ source: `/${page}.html`, destination: `/${page}`, permanent: true })),
    ];
  },
};
