---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 065438289c2dadf8157a47dedeadf79345c5fa835c631451107ae0a74e9de246
title: Dinamização perfeita
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd6d4bf2e215b428d41b40b564b507f5d7ddad2435bcffe7e3b5bf6e573fd06d
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Dinamização perfeita

**Observação**: o seguinte se aplica apenas a certas fontes de dados multidimensionais.

No Tableau, a dinamização perfeita se refere a trabalhar com hierarquias das seguintes maneiras:

- Usando níveis variados de detalhe, incluindo ignorar níveis (por exemplo, País e Cidade, mas não Estado).
- Usando níveis variados de detalhe em diferentes divisórias da planilha simultaneamente (por exemplo, Família de produtos na divisória Colunas e Departamento de produtos em Cor).
- Usando níveis variados de detalhe fora de ordem (por exemplo, Trimestre antes de Ano).

Por exemplo, na exibição a seguir, a hierarquia Mercado é dividida para mostrar o nível Estado como Linhas e o nível Região como Cor.

![Um gráfico que exibe o lucro por estado e produto, segmentado por mercado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/pivot1.png)