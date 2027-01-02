---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17c2d2e048c256ade21138505ee045fdd9d7bfc4d98ff6f489c94f703020a0c6
title: Prognostisering när det inte finns något datum i vyn
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a0eb21e98e7910a5f85ef083365c8e9d979955985d67e45d9cb511c82629842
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

![En dialogruta med alternativ för att ställa in prognoslängd, källdataaggregering och prognosmodell.](/tableau/next/sv-se/pro/desktop/sv-se/Img/forecast_integer1.png)