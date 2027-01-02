---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d63b037da78f45fa03e48416c624f7e3f6fdb5166b42b8804fda436c9190dfe
title: Filtros e expressões de nível de detalhe
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd10a9ae5e4b423c750f30f9815461fcf5516db339808ff9a6aced5c74689b2c
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Filtros e expressões de nível de detalhe

Existem vários tipos diferentes de filtro no Tableau e eles são executados na ordem mostrada a seguir, de cima para baixo.

![Uma lista de tipos de filtros inclui filtros de extração, fonte de dados, contexto, dimensão, medida e cálculo de tabela. ](/tableau/next/pt-br/public/desktop/pt-br/Img/calculations_lod_filters.png)

O texto à direita mostra onde as expressões de nível de detalhe são avaliadas nesta sequência.

Os filtros de extração (em laranja) só serão relevantes se você estiver criando uma extração do Tableau a partir de uma fonte de dados. Os filtros de cálculos de tabela (em azul escuro) são aplicados depois que os cálculos são executados e, portanto, ocultam marcas sem filtrar os dados subjacentes utilizados nos cálculos.

Se você estiver familiarizado com SQL, pense nos filtros de medida como equivalentes à cláusula HAVING em uma consulta e nos filtros de dimensão como equivalentes à cláusula WHERE.

Como os cálculos FIXED são aplicados antes dos filtros de dimensão, a menos que você promova os campos na divisória Filtro para [Usar filtros de contexto](https://help.tableau.com/v0.0/public/desktop/pt-br/filtering_context.htm), eles serão ignorados. Por exemplo, considere se você tem o seguinte cálculo em uma divisória de uma exibição, juntamente com \[State\] em uma divisória diferente:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Este cálculo lhe dará a proporção das vendas de um estado em relação ao total de vendas.

Se você colocar \[State\] na divisória Filtros para ocultar alguns dos estados, o filtro afetará apenas o numerador no cálculo. Como o denominador é uma expressão de nível de detalhe FIXED, ele dividirá as vendas para os estados na exibição em relação ao total de vendas para todos os estados, incluindo as que tenham sido filtradas fora da exibição.

As expressões de nível de detalhe INCLUDE e EXCLUDE são consideradas após os filtros de dimensão. Por isso, se você deseja que os filtros se apliquem à sua expressão de nível de detalhe FIXED, mas não quer usar filtros de contexto, considere a possibilidade de reescrevê-los como expressões INCLUDE ou EXCLUDE.