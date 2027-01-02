---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f128fa794b48f94397547518a2dac585c05e0921678af54ee6c4c85cbeb91c1
title: Prognostisering när det inte finns något datum i vyn
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a37ffb7a589b83935d63508c04b3a52f586da48fd4e5a87ccf1e78f57f72d744
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Prognostisering när det inte finns något datum i vyn

Om det inte finns något giltigt datum i vyn letar Tableau efter en dimension i vyn som har heltalsvärden. Om den hittar en sådan dimension använder den det för att förutsäga ytterligare värden för mätvärden i vyn. Precis som med ett datum, när en heltalsdimension väljs för att mätvärdena ska förutsägas används den inte längre för att partitionera data. Om det finns fler än en sådan heltalsdimension går Tableau i denna ordning:

- En heltalsdimension på hyllan Kolumner. Om det finns fler än en sådan dimension använder det den första (längst till vänster på hyllan).
- En heltalsdimension på hyllan Rader.
- En heltalsdimension på hyllan Sidor.
- En heltalsdimension på kortet Markeringar.

När Tableau använder en heltalsdimension för att prognosticera, anger dialogrutorna Prognosalternativ och Prognosbeskrivning automatiskt att prognosen aggregerar efter perioder:

![En dialogruta med alternativ för att ställa in prognoslängd, källdataaggregering och prognosmodell.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast_integer1.png)