---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3fbb0ed19dd43aa4ff3c3dd6393581f248510af3fbc6dad8a803e3810d6566a
title: Dinamização perfeita
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 173454986223f074246cdbc8455a2a4de373575a72454a1225f03a27a68ee7da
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

![Um gráfico que exibe o lucro por estado e produto, segmentado por mercado.](/tableau/next/pt-br/pro/desktop/pt-br/Img/pivot1.png)