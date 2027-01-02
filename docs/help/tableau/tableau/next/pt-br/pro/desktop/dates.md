---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a4e2f1f376f197780456fe3796fa973196b3aeaf9b240a57e02bce750c9694a
title: Datas e horas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/dates.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ae8ee279a499958826de809c0e1c3a1837a521d6f8d4b1aa6cb7ffe5ad92fe7
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Datas e horas

A forma como você trabalha com datas no Tableau depende do tipo de fonte de dados utilizada: se é relacional ou de cubo (multidimensional). A seção a seguir discute as diferenças.

## Datas em fontes de dados relacionais

Para fontes de dados relacionais, datas e horas são dimensões e são identificadas pelo ícone de data ![Ícone Valores da data.](/tableau/next/pt-br/pro/desktop/pt-br/Img/symbol_date.png) ou de data e hora ![Valores de data e hora.](/tableau/next/pt-br/pro/desktop/pt-br/Img/symbol_datetime.png). For exemplo, as dimensões Data do pedido e Data de envio de uma fonte de dados do Excel são mostradas aqui.

![Painel Dados com dois campos abaixo da tabela de pedidos destacados: Data do pedido e Data de envio.](/tableau/next/pt-br/pro/desktop/pt-br/Img/dates_2.png)

Quando você coloca uma data relacional em uma divisória, o nome do campo é automaticamente modificado para refletir o nível de data padrão. O Tableau define o nível de data padrão como o nível no qual existem várias instâncias. Por exemplo, se o campo de data incluir vários anos, o nível padrão será ano. Entretanto, se o campo de data contiver dados para apenas um ano, mas incluir vários meses, o nível padrão será mês.

Se você não quiser que o Tableau selecione automaticamente um nível de data e preferir um campo contínuo, poderá clicar com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo no painel Dados e selecionar Converter em contínua. Em seguida, a dimensão fica verde no painel Dados; agora quando você usar essa dimensão em uma exibição, ela será contínua. É fácil fazer a reversão selecionando Converter em discreta no menu de contexto do campo no painel Dados. Você também poderá converter um campo na exibição em contínuo enquanto ele estiver em uma divisória selecionando Contínuo em seu menu de contexto (clique com o botão direito do mouse no campo ou clique no campo pressionando a tecla Control no Mac). O campo na divisória se torna verde, mas o campo no painel Dados ainda é discreto.

## Datas em fonte de dados de cubo (multidimensionais)

No Tableau Desktop, as fontes de dados de cubo (multidimensionais) são compatíveis apenas com o Windows.

Para fontes de dados de cubo, as dimensões de datas costumam ser organizadas em hierarquias que contêm níveis como ano, trimestre e mês. Além disso, algumas fontes de dados multidimensionais têm inteligência de tempo habilitada, o que possibilita observar níveis de dados de maneiras diferentes, como Meses por trimestre, Finais de semana etc. Esses níveis são representados como atributos da hierarquia. As hierarquias e os atributos são definidos quando o cubo é criado e você não consegue modificá-los no Tableau. For exemplo, a dimensão Ano de uma fonte de dados Oracle Essbase é mostrada aqui.

![O menu de dimensões com opções para cenário, mercado, produto e ano.](/tableau/next/pt-br/pro/desktop/pt-br/Img/dates_1.png)

Quando você coloca uma data multidimensional em uma divisória, o campo é tratado como qualquer outra dimensão. Por exemplo, você pode detalhar, etc.

## Outros artigos nesta seção