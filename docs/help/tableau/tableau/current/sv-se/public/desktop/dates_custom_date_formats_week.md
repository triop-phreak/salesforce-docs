---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8114d6fdbc6e96ffa6b1038a6d85e361f32344ea81e103d89472defb814fbb00
title: Använda veckobaserade platshållare i anpassade datumformat
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ef32f73bf58730b7bfd400e4b536ed2d24adf164fce6c75ccc02c3fdfcfc64e
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Formatera datum med ISO-8601 för veckor och år

För många europeiska språkzoner (se nedan) tillåter Tableau formatering av datum med ISO-8601 för veckor och år.

Expandera för att se vilka europeiska språkzoner som har stöd för ISO-8601 i Tableau

da-DK, danska (Danmark)

se-SE, nordsamiska (Sverige)

rm-CH, rätoromanska (Schweiz)

sms-FI, skoltsamiska (Finland)

is-IS, isländska (Island)

de-DE, tyska (Tyskland)

km-KH, khmer (Kambodja)

nl-NL, nederländska (Nederländerna)

smj-SE, lulesamiska (Sverige)

fi-FI, finska (Finland)

nn-NO, nynorska (Norge)

it-IT, italienska (Italien)

it-CH, italienska (Schweiz)

nb-NO, norska, bokmål (Norge)

pl-PL, polska (Polen)

sv-SE, svenska (Sverige)

et-EE, estländska (Estland)

lv-LV, lettländska (Lettland)

hsb-DE, högsorbiska (Tyskland)

kl-GL, grönländska (Grönland)

mk-MK, makedonska (Nordmakedonien)

fo-FO, färöiska (Färöarna)

se-NO, nordsamiska (Norge)

as-IN, assamesiska (Indien)

fy-NL, frisiska (Nederländerna)

se-FI, nordsamiska (Finland)

ps-AF, pashto (Afghanistan)

prs-AF, dari (Afghanistan)

de-CH, tyska (Schweiz)

sv-FI, svenska (Finland)

dsb-DE, lågsorbiska (Tyskland)

de-LU, tyska (Luxemburg)

fr-CH, franska (Schweiz)

smj-NO, lulesamiska (Norge)

de-LI, tyska (Liechtenstein)

sma-NO, sydsamiska (Norge)

sma-SE, sydsamiska (Sverige)

smn-FI, enaresamiska (Finland)

Vecko- och årsnumreringen i en ISO-8601-kalender skiljer sig från en vanlig gregoriansk kalender. Så här visas 2 januari 2011:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kalendersystem</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Veckonummer</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Årsnummer</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gregoriansk standard</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

När du formaterar datum är det viktigt att månads-, vecko- och årsnummer alla kommer från samma kalendersystem. Annars kan det hända att datumet inte stämmer. Du kan göra detta på ett av två sätt:

- Låt Tableau gissa vilket kalendersystem du vill använda för varje platshållare. Om du till exempel skriver `mm yyyy` (en månad följd av ett år) använder Tableau gregoriansk standard. I sådant fall är det logiskt att använda det året med ett månadsnummer.
- I formatsträngen placerar du en kommentar efter varje vecka (vv) eller år (åååå) för att indikera vilken typ av platshållare det ska vara:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kommentar</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kalender som ska användas</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Exempel på formatsträng</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Å]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vv[Å] åååå[Å]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[å]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gregoriansk standard</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">vv[å] åååå[å]</td></tr></tbody></table>

  

Viktigt: För att få rätt veckonummer enligt ISO-8601 måste datorns plats ställas in på en av [ovanstående](#Expand) språkzoner, och du måste ställa in datakällans veckostart på måndag. (Mer information om detta finns i [Datumegenskaper för en datakälla](https://help.tableau.com/current/public/desktop/sv-se/date_properties.htm).)

Annars numrerar Tableau veckor med hjälp av inställningen för datakällans veckostart, vilket kan leda till ofullständiga veckor i början och slutet av året.

**Obs!** ISO-veckonumrering görs inte om du använder ett räkenskapsår som inte börjar i januari, oavsett språkzon.

## Exempel på formatsträngar för den 31 december 2013

Här är några exempel på formatsträngar för den 31 december 2013, där m står för en månad eller en dag i månaden. Tidsplatshållare, som timmar, minuter och sekunder, har ingen inverkan på huruvida ett år är baserat på vecka eller år.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Formatsträng</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formaterade utdata</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå[Å]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå vv</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå[å]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm åååå[Å]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">åååå mm vv</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm åååå vv</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv mm åååå</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv mm åååå[Å]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (formatet är tvetydigt)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå[å] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå mm åååå</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vv åååå åååå mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">åååå mm vv åååå</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>