# Relatório técnico — Projeto Lagarta: ConectaDoação

## Objetivo

O ConectaDoação orienta pessoas interessadas em doar roupas, alimentos, livros e brinquedos. Permite montar uma cesta, consultar instituições e buscar um endereço para auxiliar na escolha do ponto de entrega. O projeto utiliza Next.js, React, JavaScript e CSS.

## Cliente: navegador do usuário

O navegador apresenta a interface e executa as interações. Os scripts são carregados com `next/script`, após a página se tornar interativa.

| Arquivo | Responsabilidade |
|---|---|
| `js/inicio.js` | Selecionar categorias e mostrar orientações iniciais. |
| `js/doacoes.js` | Adicionar, remover e contabilizar os itens da cesta. |
| `js/locais.js` | Filtrar os pontos de doação. |
| `js/endereco.js` | Consultar a API Photon e apresentar endereços encontrados. |
| `js/entrega.js` | Compartilhar dados de destino e gerar links de rotas. |
| `js/login.js` | Executar a demonstração de login. |

A cesta utiliza `localStorage`. O endereço confirmado e o destino escolhido utilizam `sessionStorage`, mantendo os dados durante a sessão da aba. O login é demonstrativo e não verifica credenciais em um servidor.

## Servidor: Next.js

O Next.js organiza as rotas e gera a estrutura das páginas. Na configuração atual, as páginas são pré-renderizadas durante o build de produção.

| Componente | Responsabilidade |
|---|---|
| `RootLayout`, em `app/layout.jsx` | Definir o documento, o idioma e importar os estilos globais. |
| `components/Header.jsx` | Apresentar o cabeçalho e a navegação. |
| `components/Footer.jsx` | Apresentar o rodapé. |
| Arquivos `page.jsx` | Definir o conteúdo de cada página. |

Esses arquivos são componentes de servidor. A aplicação ainda não possui componentes próprios com `"use client"`; a interatividade utiliza os scripts de navegador existentes. Não há API interna, banco de dados ou autenticação no servidor.

## Rotas da aplicação

O App Router define as rotas a partir da estrutura de pastas em `app/`.

| Rota | Arquivo | Finalidade |
|---|---|---|
| `/` | `app/page.jsx` | Apresentação e seleção inicial. |
| `/como-funciona` | `app/como-funciona/page.jsx` | Orientações sobre a proposta. |
| `/locais` | `app/locais/page.jsx` | Consulta e filtros de instituições. |
| `/quero-doar` | `app/quero-doar/page.jsx` | Cesta e escolha de entrega. |
| `/sobre` | `app/sobre/page.jsx` | Informações sobre o projeto. |
| `/login` | `app/login/page.jsx` | Formulário demonstrativo de login. |

As URLs antigas terminadas em `.html` redirecionam para as novas rotas por meio de `next.config.mjs`.

## API Photon e consumo de JSON

A API Photon transforma um endereço escrito em informações geográficas, incluindo latitude e longitude. Ela utiliza dados do OpenStreetMap. No projeto, sua função é permitir que o usuário encontre e confirme sua localização antes de escolher um ponto de doação.

1. O usuário digita um endereço em **Quero doar**.
2. `js/endereco.js` envia uma requisição com `fetch()` para `https://photon.komoot.io/api/`.
3. A API devolve endereços e coordenadas em JSON.
4. `resposta.json()` interpreta os dados recebidos.
5. O site apresenta os resultados para confirmação do usuário.
6. Após a confirmação, o site estima a distância em linha reta até os pontos de entrega cadastrados.

A consulta ocorre diretamente no navegador, sem passar por uma API própria do Next.js. O texto do endereço é enviado ao serviço externo ao realizar a busca. O cálculo de proximidade é feito pela aplicação, não pela Photon, e não representa a distância de um trajeto real.

A Photon não registra doações, não autentica usuários e não agenda entregas. Os links do Google Maps abrem rotas em um serviço externo e não constituem consumo de JSON pelo projeto.

## Limitações e adequação ao requisito

O projeto já consome JSON de uma API externa na busca de endereço. Entretanto, categorias, itens e informações das instituições estão definidos no código e não são carregados por API.

Se o requisito acadêmico exigir que os dados principais também sejam consumidos por API, será necessário implementar endpoints como `/api/locais` e `/api/categorias` e adaptar o frontend para consultá-los. Esses endpoints são sugestões de evolução e não estão implementados.
