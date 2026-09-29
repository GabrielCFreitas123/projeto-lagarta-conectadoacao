import { readFile, mkdir, writeFile } from 'node:fs/promises';

// Mantém a lógica existente isolada por página e garante a ordem das dependências.
const pages = {
  index: ['inicio'],
  locais: ['entrega', 'locais'],
  'quero-doar': ['entrega', 'doacoes', 'endereco'],
  login: ['login'],
};
await mkdir('public/scripts', { recursive: true });
for (const [page, scripts] of Object.entries(pages)) {
  const contents = [];
  for (const script of scripts) {
    const source = await readFile(`js/${script}.js`, 'utf8');
    contents.push(script === 'entrega' ? source : `(() => {\n${source}\n})();`);
  }
  await writeFile(`public/scripts/${page}.js`, `(() => {\n${contents.join('\n')}\n})();\n`);
}
