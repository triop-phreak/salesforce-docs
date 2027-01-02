---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b50f4c8f42a08cd0b97c4eb76c5d1dd8975415d053a45cc9e693672f464b062c
title: Datum och tider
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dates.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49d5ba89bb0c3e1e48fa6d13766d8dab43997f2d7c48e12264d6db8eeac6fab8
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Datum och tider

## Datum i relationsdatakällor

När det gäller relationsdatakällor är datum och tider dimensioner och identifieras med någon av ikonerna för datum ![Ikonen för datavärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_date.png) och datumtid ![datum- och tidsvärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_datetime.png). Dimensionerna Orderdatum och Leveransdatum från en Excel-datakälla visas som exempel här.

![Rutan Data med två markerade fält under beställningstabellen: Orderdatum och Leveransdatum.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_2.png)

När du placerar ett relationsdatum på en hylla ändras fältnamnet automatiskt så att det återspeglar standarddatumnivån. Tableau definierar standarddatumnivån som den nivå där det finns flera instanser. Om datumfältet exempelvis innehåller flera årtal blir standardnivån år. Om datumfältet däremot innehåller data för ett enda år, men samtidigt inkluderar flera månader, blir standardnivån månad.

Om du inte vill att Tableau ska välja datumnivå automatiskt utan hellre vill ha ett kontinuerligt fält, så kan du högerklicka (kontrollklicka på Mac) på fältet i rutan Data och välja Konvertera till kontinuerligt. Dimensionen blir sedan grön i rutan Data. När du hädanefter använder den dimensionen i en vy kommer den att vara kontinuerlig. Du kan lätt ändra tillbaka genom att välja Konvertera till diskret från fältets snabbmeny i rutan Data. Du kan även konvertera ett fält i vyn till kontinuerligt när det finns på en hylla genom att välja Kontinuerligt på dess snabbmeny (högerklickar (kontrollklicka på Mac) i fältet). Fältet på hyllan blir grönt, men fältet i rutan Data är fortfarande diskret.

## Datum i flerdimensionella datakällor (kuber)

I Tableau Desktop stöds flerdimensionella datakällor (kuber) endast i Windows.

När det gäller flerdimensionella datakällor ordnas datumdimensionerna vanligtvis i hierarkier med nivåer som år, kvartal och månad. En del flerdimensionella datakällor använder dessutom tidsinformation, vilket gör det möjligt att analysera nivåer av data på olika sätt, t.ex. Månader per kvartal, helger o.s.v. De här nivåerna visas som attribut för hierarkin. Hierarkier och attribut definieras när den flerdimensionella datakällan skapas. Du kan inte ändra dem i Tableau. Nedan visas dimensionen År från en Oracle Essbase-datakälla som exempel.

![Menyn Dimensioner med alternativ för scenario, marknad, produkt och år.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_1.png)

När du placerar ett flerdimensionellt datum på en hylla behandlas fältet som vilken annan dimension som helst. Du kan exempelvis gå nedåt, gå uppåt och så vidare.

## Andra artiklar i det här avsnittet