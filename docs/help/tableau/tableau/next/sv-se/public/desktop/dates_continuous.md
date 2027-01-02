---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b9be573caa588e1c415b207b482537fb75e7dec22ad20a1aa2298a90a24a829
title: Kontinuerliga datum
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58b7c148a70ede77983cf3323e2b5088382f3d64d4129c1f6e10208fce73667c
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Kontinuerliga datum

Som standard visas datum i vyn som ett diskret fält. Datumdelar (som år eller månad) kan användas som ett vanligt diskret fält och skapa etiketter i vyn.

Datum kan dock ändras till kontinuerliga efter behov. Välj ett av alternativen för kontinuerligt datum på fältets snabbmeny för att använda datumavkortningar (såsom mars 2020 eller 25/03/2022) istället för datumdelar. Kontinuerliga datum skapar en axel i vyn.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Diskret datumdel</td><td>Kontinuerligt datumavkortning</td></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/sv-se/Img/date_level_date_part.png" alt="En listrutemeny med följande datumalternativ markerade: år, kvartal, månad, dag och mer."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/sv-se/Img/date_level_date_value.png" alt="En listrutemeny med följande datumvärden markerade: år, kvartal, månad, veckonummer, dag och mer."></td></tr></tbody></table>

## Ändra standard

Högerklicka (kontroll-klicka på Mac) på fältet i rutan Data och välj Konvertera till kontinuerlig för att göra ett angivet datumfält kontinuerligt som standard. Fältet blir grönt och har som standard ett kontinuerligt datum när det används i vyn. Högerklicka (kontroll-klicka på Mac) på fältet i rutan Data och välj Konvertera till diskret för att återgå till diskret igen.

## Se även

Se [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/v0.0/public/desktop/sv-se/datafields_typesandroles.htm) för mer information om effekten av att använda kontinuerliga eller diskreta fält.