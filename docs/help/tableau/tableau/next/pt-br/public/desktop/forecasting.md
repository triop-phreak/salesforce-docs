---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d1ac896f97dea03420ce8bf8c2bab27b6a9caf5f3bf27f07bff0125df3d311b
title: Previsão
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c4edd81a2e15819c2b9e0871f10556e52d3e83b111d0b0b253ce9186c25b8bb
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Previsão

Você pode adicionar uma previsão a uma exibição, quando houver pelo menos uma dimensão de data e uma medida na exibição. Se você está interessado em modelagem preditiva, também disponível no Tableau, veja [Como funcionam as funções de modelagem preditiva no Tableau](https://help.tableau.com/v0.0/public/desktop/pt-br/predictions_overview.htm).

Para ativar a previsão, clique com o botão direito do mouse (clique pressionando a tecla control no Mac) na visualização e escolha Previsão > Mostrar previsão, ou escolha Análise > Previsão > Mostrar previsão.

Quando nenhuma dimensão de data estiver presente, você pode adicionar uma previsão caso haja um campo de dimensão na exibição com valores inteiros. Para obter detalhes, consulte [Previsão quando não houver data na exibição](https://help.tableau.com/v0.0/public/desktop/pt-br/forecast_no_date.htm).

Você pode prever dados de série de período quantitativos usando modelos de suavização exponencial no Tableau Desktop. Com a suavização exponencial, as observações recentes recebem relativamente mais peso do que as mais antigas. Esses modelos capturam a tendência de evolução ou a sazonalidade dos seus dados e os extrapolam no futuro. A previsão é totalmente automática, porém, configurável. Muitos resultados de previsão podem se tornar campos em suas visualizações.

Quando estiver mostrando uma previsão, os valores futuros para a medida são mostrados ao lado dos valores reais.

## Restrições de previsão

A previsão não tem suporte para fontes de dados multidimensionais. No Tableau Desktop, as fontes de dados multidimensionais são compatíveis apenas com o Windows.

Você pode publicar uma exibição que contém uma previsão e visualizar a previsão quando ver ou editar a exibição na Web, mas não pode modificar ou adicionar uma previsão quando estiver editando uma exibição na Web.

Além disso, será possível adicionar uma previsão a uma exibição, se ela contiver um dos seguintes itens:

- Cálculos de tabela
- Medidas desagregadas
- Cálculos percentuais
- Totais gerais ou subtotais
- Valores de data com agregação definida como Data exata

## Outros artigos nesta seção