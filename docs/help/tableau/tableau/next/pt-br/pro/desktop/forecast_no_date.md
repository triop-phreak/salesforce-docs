---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e696efe87e46e3df531d18b633502e159852902121450387bbcfc9dd74d32a00
title: Previsão quando não houver data na exibição
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fe6208573fc914e572124478329c70b1271d0c4f9093451328f7853d511c609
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

![Uma caixa de diálogo com opções para definir a duração da previsão, a agregação de dados de origem e o modelo de previsão.](/tableau/next/pt-br/pro/desktop/pt-br/Img/forecast_integer1.png)