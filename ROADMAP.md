# Roadmap | ConectaDoação

[Voltar à apresentação](README.md) · [Relatório técnico](RELATORIO-TECNICO.md) · [Experimentar a demonstração](https://gabrielcfreitas123.github.io/GabrielCFreitas123/#demo)

Este roadmap é uma proposta de evolução, não um cronograma. As próximas etapas ainda não estão implementadas.

## Entregue

- **Descoberta e orientação:** quatro categorias, dicas por tipo de item e página inicial responsiva.
- **Cesta persistente:** incluir, remover, contar e limpar itens; as escolhas ficam no navegador.
- **Consulta de locais:** quatro opções em São Paulo, com busca por nome ou item e filtros por categoria, bairro e retirada agendada.
- **Endereço e rota:** busca opcional via Photon, sugestão aproximada em linha reta para pontos compatíveis e abertura de rota no Google Maps. Há seleção manual se a busca não estiver disponível.
- **Base técnica:** migração para Next.js, redirecionamento das URLs antigas, relatório da arquitetura e testes de comportamento. O login é apenas demonstrativo.

## Próximas prioridades propostas

1. **Revisar as informações dos pontos.** Conferir categorias aceitas, condições de entrega e links oficiais. Mostrar a data da última revisão em cada cartão.
2. **Melhorar a busca de ponta a ponta.** Tornar mais claros os resultados vazios e a alternativa manual, e testar o caminho completo com teclado e celular.
3. **Ampliar a cobertura com critério.** Incluir novos pontos e cidades quando houver fonte oficial e cuidados atualizados. Usar coordenadas de entrada confirmadas onde possível; manter explícito que proximidade em linha reta não é distância de trajeto.

## Ideias para avaliar depois

- **Mapa integrado:** complementar a lista sem torná-la dependente do mapa.
- **Cadastro de novos pontos:** permitir sugestões, com revisão antes de publicar.
- **API interna e banco de dados:** avaliar quando o catálogo justificar sair dos dados definidos no código. Possíveis endpoints: `/api/locais` e `/api/categorias`, ainda inexistentes.

As condições de recebimento podem mudar. Confirme os detalhes com a instituição antes de sair. O site não confirma, agenda nem registra a entrega.
