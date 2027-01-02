---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8536ffa7de64f8bbded7aa74d96fe034da0c25c0fc96c2519c8f81e37843e81d
title: Exempel – Belysa med hjälp av beräkningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a941afc548bbc5675149aeecb58ea1d86b262f99a3a36c74ec6b2ecd1d5eb079
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Exempel – Belysa med hjälp av beräkningar

Belysa är en teknik för att visa diskreta tröskelvärden baserade på ett mätvärde. Till exempel kanske du vill färgkoda försäljning så att de försäljningar som är över 10 000 är gröna och de under 10 000 är röda. En belysande beräkning är ett specialfall av en beräkning som resulterar i ett diskret mätvärde. Ett diskret mätvärde är en beräkning som är en oberoende variabel (och därför ett mätvärde), men som får ett diskret resultat (till skillnad mot ett kontinuerliga resultat). Därmed namnet diskret mätvärde. Här är ett exempel:

![En beräkningsdialogruta som visar en formel som använder IIF-funktionen för att kontrollera om ett villkor uppfylls och returnerar ett värde för sant, ett annat för falskt och ett valfritt tredje värde eller NULL för okänt.](/tableau/next/sv-se/public/desktop/sv-se/Img/calc_spotlight1.png)

Formeln i det här exemplet definierar ett diskret mätvärde med namnet Belysa försäljning. Diskreta mätvärden visas alltid med en blå abc \-ikon i rutan Data. Belysa försäljning klassificeras som ett mätvärde i Tableau eftersom det är en funktion av ett annat mätvärde. Det är diskret för att det producerar diskreta värden (”Bra” och ”Dåligt”). Här är ett exempel på detta kategoriska mätvärde i bruk:

![En tabell i en visualisering som visar försäljningen för olika kategorier och underkategorier inom tre segment: konsument, företag och hemmakontor.](/tableau/next/sv-se/public/desktop/sv-se/Img/calc_spotlight2.png)

Här är Belysa försäljning på Färg på kortet Markeringar. Det visas med prefixet AGG eftersom det är en aggregerad beräkning. Värden över 10 000 och under 10 000 tilldelas olika färger.