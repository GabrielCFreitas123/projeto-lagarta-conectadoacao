# ConectaDoação | Projeto Lagarta

![ConectaDoação: escolha os itens, encontre um ponto de doação e planeje a entrega em São Paulo.](docs/conectadoacao-capa.svg)

**Doe o que você não usa. Ajude quem precisa.** Uma aplicação extensionista que orienta a doação de roupas, alimentos, livros e brinquedos em São Paulo.

[Experimentar a demonstração](https://gabrielcfreitas123.github.io/GabrielCFreitas123/#demo) · **[Ver roadmap](ROADMAP.md)** · [Ler o relatório técnico](RELATORIO-TECNICO.md) · [Versão original em HTML](https://github.com/GabrielCFreitas123/Projeto-lagarta)

## Comece por aqui

| Etapa | O que você pode fazer |
| --- | --- |
| **01 · Escolher** | Selecione uma das quatro categorias e veja os cuidados com os itens. |
| **02 · Montar a cesta** | Registre itens e quantidades. A lista fica no seu navegador. |
| **03 · Encontrar um local** | Filtre os pontos compatíveis, consulte as condições e escolha como entregar. |
| **04 · Planejar a rota** | Abra o trajeto no Google Maps. Se a busca de endereço falhar, escolha o destino manualmente. |

A demonstração do portfólio é **simplificada**: permite escolher categorias e ver os locais compatíveis. Para experimentar a cesta, a busca de endereço e os links de rota, execute o aplicativo Next.js completo conforme os passos abaixo. O site **não agenda nem registra doações**.

## O projeto por dentro

**Next.js (App Router)** e **React** organizam as páginas; **JavaScript** no navegador cuida da cesta, dos filtros e da busca; **CSS** adapta a interface a diferentes telas. O endereço é consultado pelo **Photon** (OpenStreetMap), e a rota abre no **Google Maps** em outra página. Não há API interna, banco de dados ou autenticação real. O [relatório técnico](RELATORIO-TECNICO.md) detalha responsabilidades, rotas e integrações.

## Executar a versão Next.js

Requer Node.js 20.9 ou superior e npm.

```bash
git clone https://github.com/GabrielCFreitas123/projeto-lagarta-conectadoacao.git
cd projeto-lagarta-conectadoacao
npm ci
npm run dev
```

Abra http://localhost:3000. Para verificar e executar em produção:

```bash
npm test
npm run build
npm start
```

As páginas ficam em `app/`, com rotas `/`, `/como-funciona`, `/locais`, `/quero-doar`, `/sobre` e `/login`. O layout global importa `css/style.css`. Os scripts em `js/` preservam a lógica de cesta, filtros e endereço e são agrupados automaticamente por `scripts/build-client.mjs` antes de iniciar ou compilar. Os links fazem navegação completa para reinicializar cada página e seus eventos. Links antigos `.html` redirecionam para as novas rotas. O login continua demonstrativo, sem autenticação real.

### O que os testes cobrem

`npm test` executa 12 testes de comportamento, incluindo cesta persistida, sugestão de local, geração de rotas e seleção manual quando a busca de endereço falha.

### Enviar ao GitHub

Revise os arquivos com `git status`, faça o commit e envie ao repositório:

```bash
git add .
git commit -m "Migra ConectaDoação para Next.js"
git push
```

O `.gitignore` exclui dependências, builds e arquivos de ambiente. Versione `package-lock.json`. Para reproduzir as versões verificadas, use `npm ci`. Para publicar o site, importe o repositório em um serviço com suporte a Next.js, como a Vercel. O GitHub guarda o código; esta configuração não publica diretamente no GitHub Pages.

## 1. Ideação

O processo de ideação começou a partir de uma pergunta simples: como utilizar conhecimentos de desenvolvimento web para resolver ou reduzir um problema real da comunidade?

Uma dificuldade comum é encontrar informações organizadas sobre onde realizar doações. Muitas pessoas possuem roupas, alimentos, livros ou brinquedos em boas condições, mas não sabem quais instituições recebem esses itens ou quais cuidados devem ser tomados antes da entrega.

A partir disso surgiu o **ConectaDoação**, uma aplicação web que tem como objetivo aproximar pessoas interessadas em doar de pontos de recebimento e iniciativas sociais.

A proposta do projeto é criar uma experiência simples e acessível para orientar o usuário e incentivar ações solidárias.

## 2. Protótipo inicial

Os arquivos do protótipo original não estão neste repositório. O diagrama no início deste README resume o fluxo implementado na versão atual.

## 3. Caráter extensionista

O projeto apresenta caráter extensionista porque procura aplicar conhecimentos acadêmicos em uma solução que pode ser utilizada pela comunidade.

O ConectaDoação facilita o acesso a informações relacionadas à doação de roupas, alimentos, livros e brinquedos. Além disso, incentiva a participação social ao apresentar orientações simples para quem deseja contribuir.

A publicação do código no GitHub permite que outras pessoas tenham acesso à solução, estudem seu funcionamento e possam adaptá-la para outras comunidades.

A página de locais reúne quatro opções reais em São Paulo (SP), com links para as páginas oficiais consultadas em setembro de 2026. Como regras de recebimento e horários podem mudar, o doador deve confirmar os detalhes diretamente com cada instituição antes da entrega.

## 4. Tecnologias utilizadas

- Next.js (App Router)
- React
- HTML5
- CSS3
- JavaScript
- Git
- GitHub

## 5. Estrutura do projeto

```text
app/                  # Páginas React e layout do Next.js
css/style.css         # Estilos responsivos
js/                   # Lógica de doações, locais e endereço
scripts/              # Agrupamento dos scripts do navegador
public/scripts/       # Gerado automaticamente (não versionado)
tests/                # Testes de comportamento
next.config.mjs       # Redirecionamentos das URLs antigas
package.json          # Dependências e comandos
```

## 6. HTML5

A página `app/page.jsx` define o início da aplicação; `app/layout.jsx` define o documento compartilhado. Os exemplos HTML abaixo descrevem a estrutura semântica original, preservada no JSX.

O início do documento utiliza:

```html
<!DOCTYPE html>
<html lang="pt-BR">
```

`<!DOCTYPE html>` informa ao navegador que o documento utiliza HTML5.

O atributo `lang="pt-BR"` indica que o conteúdo da página está em português brasileiro.

No elemento `<head>` foram adicionadas configurações importantes:

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

`charset="UTF-8"` permite a exibição correta de acentos e caracteres especiais.

A configuração `viewport` ajuda a página a se adaptar a celulares, tablets e computadores.

### Estrutura semântica

Foram utilizados elementos semânticos do HTML5, como:

- `<header>` para o cabeçalho;
- `<nav>` para o menu;
- `<main>` para o conteúdo principal;
- `<section>` para dividir as áreas do site;
- `<article>` para os cartões de conteúdo;
- `<form>` para o formulário;
- `<footer>` para o rodapé.

Essa organização melhora a leitura do código e a estrutura da página.

## 7. CSS3

O arquivo `css/style.css` controla a aparência do site.

Foram utilizadas variáveis CSS para facilitar a manutenção das cores:

```css
:root {
    --verde: #1f7a4d;
    --verde-escuro: #145436;
    --verde-claro: #e8f5ee;
}
```

Assim, as mesmas cores podem ser reutilizadas em diversos componentes.

Também foi utilizado CSS Grid:

```css
.grade-locais {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}
```

Esse código cria três colunas para os cartões de locais de doação.

### Responsividade

O projeto possui Media Queries para adaptar o layout em telas menores.

Exemplo:

```css
@media (max-width: 620px) {
    .grade-locais {
        grid-template-columns: 1fr;
    }
}
```

Quando a tela possui até 620 pixels, os cartões passam a ocupar uma coluna.

## 8. Como executar o projeto

Na página **Início**, o JavaScript mostra orientações rápidas por categoria e abre **Quero doar** com a categoria escolhida. Em **Quero doar**, permite adicionar itens e quantidades a uma cesta. As escolhas são salvas no navegador e permanecem ao atualizar a página. A cesta mostra o total, permite remover itens ou esvaziá-la. Ao seguir para **Locais**, as categorias escolhidas são usadas para mostrar apenas pontos compatíveis, e os itens da cesta aparecem em um resumo. A página permite buscar por nome ou item e filtrar por categoria, bairro ou retirada agendada. Os cartões de locais continuam visíveis sem JavaScript.

1. Clone o repositório e abra a pasta no terminal.
2. Execute `npm ci` e `npm run dev`.
3. Acesse http://localhost:3000.

Em **Quero doar**, informe rua, número, cidade e estado e clique em **Encontrar ponto mais próximo**. A busca consulta a API pública do [Photon](https://github.com/komoot/photon), com dados do OpenStreetMap, e pede confirmação do endereço encontrado. Não exige chave de API. O endereço confirmado e o local escolhido são mantidos temporariamente em `sessionStorage` para compartilhar a origem e o destino entre as duas páginas. Apagar ou editar o campo remove a origem confirmada anterior. Precisa de internet; para testar, execute `npm run dev` e abra `http://localhost:3000/quero-doar`.

O site estima as distâncias em linha reta até referências das ruas de três pontos de entrega (as coordenadas e os identificadores OSM estão em `js/entrega.js`). Essas referências não são os números exatos: tanto a distância quanto a indicação de proximidade são aproximadas, e não representam o trajeto real. A sugestão considera as categorias da cesta e a restrição a livros didáticos do GRAACC. A pessoa pode escolher qualquer ponto e abrir a rota para o endereço completo no Google Maps. A escolha não agenda nem registra uma entrega. Se a busca falhar, a seleção manual continua disponível.

O serviço público do Photon tem uso limitado e não garante disponibilidade. Para um site com maior volume, utilize uma instância própria ou um provedor contratado e cadastre as coordenadas exatas das entradas dos pontos.

## 9. Como publicar no GitHub

Crie um repositório no GitHub e envie os arquivos do projeto.

Exemplo de comandos:

```bash
git init
git add .
git commit -m "Projeto Lagarta - ConectaDoacao"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

Troque `URL_DO_SEU_REPOSITORIO` pelo endereço do repositório criado no GitHub.

## 10. Melhorias futuras

Consulte o [roadmap](ROADMAP.md) para distinguir recursos já entregues, próximas prioridades e ideias ainda sem compromisso de implementação.

## 11. Conclusão

O desenvolvimento do ConectaDoação permitiu aplicar conceitos de HTML5 e CSS3 em uma proposta voltada para a comunidade.

Com o HTML5, foi possível estruturar semanticamente o conteúdo da página.

Com o CSS3, foram trabalhados layout, cores, espaçamento, responsividade e adaptação para diferentes tamanhos de tela.

O projeto também mostrou a importância de pensar a tecnologia não apenas como exercício acadêmico, mas como ferramenta capaz de apoiar necessidades da sociedade.

## 12. Integrantes
**Nome:** Gabriel Freitas

### Conexão entre Locais, Quero doar e Google Maps

Cada ponto de entrega em **Locais** tem os links **Doar neste local** e **Ver rota no Google Maps**. O primeiro abre **Quero doar** com o local selecionado; a seleção e o endereço confirmado são recuperados ao navegar na mesma aba. As duas páginas geram rotas para o mesmo endereço completo do destino. Sem uma origem confirmada, o Google Maps permite definir o ponto de partida. A opção Unibes continua com retirada agendada, sem endereço de entrega inventado.

Os destinos e a geração das URLs ficam centralizados em `js/entrega.js`. Usamos [Maps URLs](https://developers.google.com/maps/documentation/urls/get-started), que não exigem chave de API. A rota abre no Google Maps; não há mapa incorporado nem agendamento automático.

O botão **DOAR**, no final de **Quero doar**, limpa a cesta e os dados temporários de endereço e destino, reiniciando o formulário na própria página para uma nova doação. Ele não envia pedidos nem agenda entregas com as instituições.
