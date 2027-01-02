---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2d38696e0407253540709c4f1714fde368622b69b537ba20013f3c506ff0cb8
title: Expressões de nível de detalhe em escopo da tabela
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a54d6f297da993cc2b84dc700d14d05906b064609d73f8f62af56f0610af7e6
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Expressões de nível de detalhe em escopo da tabela

É possível definir uma expressão de nível de detalhe no nível de tabela sem usar palavras-chave de escopo. Por exemplo, a expressão a seguir retorna a data de pedido mínima (mais antiga) de toda a tabela:

`{MIN([Order Date])}`

Isso equivale a uma expressão de nível de detalhe FIXED sem declaração de dimensão:

`{FIXED : MIN([Order Date])}`