---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6727f7dff5a1183303b8869d926550c016405a0117d714523a62edb3ebeb7148
title: Previsão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d59522774452aace6695260c3c6dfcb1d160c66e5909c06364f15401f27593b
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Previsão

Você pode adicionar uma previsão a uma exibição, quando houver pelo menos uma dimensão de data e uma medida na exibição. Se você está interessado em modelagem preditiva, também disponível no Tableau, veja [Como funcionam as funções de modelagem preditiva no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/predictions_overview.htm).

Para ativar a previsão, clique com o botão direito do mouse (clique pressionando a tecla control no Mac) na visualização e escolha Previsão > Mostrar previsão, ou escolha Análise > Previsão > Mostrar previsão.

Quando nenhuma dimensão de data estiver presente, você pode adicionar uma previsão caso haja um campo de dimensão na exibição com valores inteiros. Para obter detalhes, consulte [Previsão quando não houver data na exibição](https://help.tableau.com/current/pro/desktop/pt-br/forecast_no_date.htm).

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