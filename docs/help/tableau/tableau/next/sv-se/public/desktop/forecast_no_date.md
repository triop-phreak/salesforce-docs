---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29889e2be09c44a838a6d25f9a5bf854605dba2a999ae154ac5b70c98fe3bdb9
title: Prognostisering när det inte finns något datum i vyn
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 008842aa23fde5526558673a6ba548f0efb5fd055709796a11885307c2bca631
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

![En dialogruta med alternativ för att ställa in prognoslängd, källdataaggregering och prognosmodell.](/tableau/next/sv-se/public/desktop/sv-se/Img/forecast_integer1.png)