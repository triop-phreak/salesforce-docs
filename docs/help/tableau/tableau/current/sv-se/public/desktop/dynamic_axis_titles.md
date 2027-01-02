---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 377dbe1761bb3ccc5fe98c09ef983df696a373000d8587531f30d43e208d314f
title: Använda dynamiska axeltitlar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e06b8dbf9b63e99c1a76e88bfe6ec7ae7dd786517fcf0af3efacfef3a08f76c3
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda dynamiska axeltitlar

Tableaus flexibilitet låter utvecklare snabbt analysera olika datauppsättningar och visualisera data på olika sätt för en djupare analys. Men med den flexibiliteten finns ansvaret att kommunicera exakt de data som används i en visualisering. Det är till exempel viktigt att kommunicera de mätvärdesenheter som ändras baserat på ett parametervärde. Föreställ dig att du tittar på vädret som visar en prognos på 25 grader. I Fahrenheit kan den prognosen bli en fantastisk skidresa. I Celsius kan den prognosen dock vara bättre för en tur till stranden.

Som utvecklare kan du använda dynamiska axeltitlar för att uppdatera axeltiteln baserat på värdet på en parameter eller ett fält med enkelt värde (såsom en LOD-beräkning). Om [byta parametrar](https://help.tableau.com/current/pro/desktop/sv-se/parameters_swap.htm) används uppdateras axeltitlarna för att matcha de data som används.

## Fälttyper som stöds

För att användas som en dynamisk axeltitel måste fälten vara:

- Ett enkelt värde och en [fast LOD-beräkning](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod_fixed.htm)
- En parameter
- Ett konstant beräknat fält
- En överst uppsättning

## Konfigurera en dynamisk axeltitel

1. Öppna ett Tableau-blad och dra ett kontinuerligt fält till en hylla.
2. Dubbelklicka på axeln för att öppna dialogrutan Redigera axel.
3. Öppna sektionen Axeltitlar och använd listan för att välja fältet som ska användas som axeltiteln.
4. Stäng dialogrutan Redigera axel.

Följ först stegen i [Exempel: Byt mätvärden med parametrar](https://help.tableau.com/current/pro/desktop/sv-se/parameters_swap.htm) för ett mer komplext användningsfall. Följa sedan dessa steg:

1. Dubbelklicka på X-axeln för att öppna dialogrutan Redigera axel.
2. Öppna sektionen Axeltitlar, välj Parameter och sedan väljaren Platshållare 2.
3. Stäng dialogrutan Redigera axel.
4. Upprepa dessa steg för Y-axeln med Platshållare 1.

Nu uppdateras axeltitlarna för att återspegla de data som visas allt eftersom parametrarna ändras.

## Förstå begränsningar och extrema fall

Dynamiska axeltitlar rensas när typen av visualisering ändras med Visa mig. Om undertexter används, visas undertexten efter den dynamiska axeltiteln, precis som för anpassade titlar. Automatiska undertexter fylls bara i när en kontinuerlig datumvärdeaxel finns som filtreras till ett enda år med minst två tidsperioder. Funktionen för dynamisk axeltitel fungerar inte när du använder arbetsbladet i [berättelser](https://help.tableau.com/current/pro/desktop/sv-se/stories.htm) (en sekvens med visualiseringar som samverkar för att förmedla information).