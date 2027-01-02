---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89a706d96b532bb5d97bf3b08530fcbe8446a4b0444109b8e2431cb1a877f15c
title: Previsão quando não houver data na exibição
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e4de734696621d74bfbbcf8f74a3cd1049b1ac04c7b31f103e69a8d10813ce1
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Previsão quando não houver data na exibição

Se uma data válida não estiver na exibição, o Tableau irá procurar uma dimensão na exibição que tenha valores inteiros. Se ele encontrar tal dimensão, a usará para prever valores adicionais para medições na exibição. Como acontece com uma data, quando uma dimensão inteira for selecionada para ordenar as medidas a serem previstas, ela não é mais usada para particionar os dados. Se houver mais de uma dimensão inteira deste tipo, o Tableau irá nesta ordem:

- Uma dimensão inteira na divisória Colunas. Se houver mais de uma dimensão deste tipo, ele usará a primeira (à extrema esquerda na divisória).
- Uma dimensão inteira na divisória Linhas.
- Uma dimensão inteira na divisória Páginas.
- Uma dimensão inteira no cartão Marcas.

Quando o Tableau estiver usando uma dimensão inteira para prever, as caixas de diálogo Opção de previsão e Descrição de previsão automaticamente irão especificar que a previsão é agregada por períodos:

![Uma caixa de diálogo com opções para definir a duração da previsão, a agregação de dados de origem e o modelo de previsão.](/tableau/current/pt-br/public/desktop/pt-br/Img/forecast_integer1.png)