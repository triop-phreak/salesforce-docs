---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14af47c38667b2f1ebf2717af6b8fcfff5ba6ef98d378e12cf12c6011340060a
title: Konvertera diskreta fält till kontinuerliga och tvärtom
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4085e8b7b02aa757d7332d8d5cde9e9674dc892e6455a3187754c10aecc92f16
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konvertera diskreta fält till kontinuerliga och tvärtom

Du kan konvertera mätvärden från diskreta till kontinuerliga eller från kontinuerliga till diskreta. Och kan konvertera datumdimensioner och andra numeriska dimensioner att vara antingen diskreta eller kontinuerliga. Mer information om kontinuerliga och diskreta fält finns i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).

Du kan även [Konvertera ett mätvärde till en dimension](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_convertdimtomeas.htm).

## Konvertera mätvärden

Du kan konvertera mätvärden från diskreta till kontinuerliga eller från kontinuerliga till diskreta. Klicka på fältet och välj Diskret eller Kontinuerligt. Fältet är grönt när det är kontinuerligt och blått när det är diskret.

Om du vill ha mätvärden i Data\-fönstret högerklickar du på fältet och väljer Konvertera till diskret eller Konvertera till kontinuerligt. Färgen på fältet ändras därefter.

## Konvertera datumfält

Du kna konvertera datumfält mellan diskreta och kontinuerliga. Diskreta datum agerar som etiketter och kontinuerliga datum får en axel som liknar ett mätvärde.

Klicka på valfritt datumfält i vyn och välj ett av alternativen i snabbmenyn för att ändra det från diskret till kontinuerligt eller från kontinuerligt till diskret.

Om du vill konvertera ett datumfält i Data\-fönstret (och därmed fastställa standardresultatet när du drar in det i en vy) så högerklickar du på fältet och väljer Konvertera till diskret eller Konvertera till kontinuerligt.

## Använda dialogrutan Släpp fält

I vissa användningsfall kan du ta en genväg genom att högerklicka och dra (Option + dra på en Mac) ett fält från datarutan till vyn. Det gör att dialogrutan Släpp fält, med olika former av fältet, öppnas. Vilka alternativ som är tillgängliga beror på vilken datatyp fältet som dras har. Det primära syftet med den här dialogrutan är att välja aggregering, men kan även tillhandahålla alternativ för att ändra från en dimension till ett mätvärde eller välja mellan ett kontinuerligt och diskret fält.

![](/tableau/current/sv-se/pro/desktop/sv-se/Img/dropfield_string.png "Dialogrutan Släpp fält för en strängdimension.")

Välj det alternativ som du vill använda och klicka på OK för att slutföra åtgärden.