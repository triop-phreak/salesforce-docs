---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 626089a38c4bf31caa5b429a00961c33d4ea43bd12606214e4516d00bf947471
title: Datas contínuas
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34d9b17eb2d2b3e73d9a6b5ea637a47a91bf2de191e224b3b846cc832d8d05f4
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Datas contínuas

Por padrão, as datas aparecem na exibição como um campo discreto. Partes de data (como ano ou mês) podem ser usadas como qualquer outro campo discreto e criar rótulos na exibição.

No entanto, você pode alterar as datas para contínua de sua preferência. Selecione uma das opções de data contínua no menu de contexto do campo para usar truncamentos de data (como março de 2020 ou 25/03/2022) em vez de partes de data. As datas contínuas criam um eixo na exibição.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Parte de data discreta</td><td>Truncamento de data contínua</td></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/pt-br/Img/date_level_date_part.png" alt="menu suspenso com as seguintes opções de data destacadas: ano, trimestre, mês, dia e muito mais."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/pt-br/Img/date_level_date_value.png" alt="menu suspenso com os seguintes valores de data destacados: ano, trimestre, mês, número da semana, dia e muito mais."></td></tr></tbody></table>

## Alterar o padrão

Para tornar uma campo de data contínua por padrão, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo no painel Dados e selecione Converter em contínua. O campo fica verde e o padrão é uma data contínua quando usado na exibição. Para reverter para discreta novamente, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo no painel Dados e selecione Converter em discreta.

## Consulte também

Para obter mais informações sobre o impacto do uso de um campo contínuo ou discreto, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/v0.0/public/desktop/pt-br/datafields_typesandroles.htm).