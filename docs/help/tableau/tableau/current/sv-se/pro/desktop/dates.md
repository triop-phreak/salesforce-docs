---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64805c64723fb0852c81502705ef8ef60feef596ded4ed3f7a4d23c19c6a1b43
title: Datum och tider
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c36fcc0b2db137b7614f0d1e3b46e5c0833497924266d514102fb56b7d6044e
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Datum och tider

Hur du arbetar med datum i Tableau beror på om du använder en relationsdatakälla eller en flerdimensionell datakälla (kub). I det här avsnittet beskrivs skillnaderna.

## Datum i relationsdatakällor

När det gäller relationsdatakällor är datum och tider dimensioner och identifieras med någon av ikonerna för datum ![Ikonen för datavärden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/symbol_date.png) och datumtid ![datum- och tidsvärden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/symbol_datetime.png). Dimensionerna Orderdatum och Leveransdatum från en Excel-datakälla visas som exempel här.

![Rutan Data med två markerade fält under beställningstabellen: Orderdatum och Leveransdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dates_2.png)

När du placerar ett relationsdatum på en hylla ändras fältnamnet automatiskt så att det återspeglar standarddatumnivån. Tableau definierar standarddatumnivån som den nivå där det finns flera instanser. Om datumfältet exempelvis innehåller flera årtal blir standardnivån år. Om datumfältet däremot innehåller data för ett enda år, men samtidigt inkluderar flera månader, blir standardnivån månad.

Om du inte vill att Tableau ska välja datumnivå automatiskt utan hellre vill ha ett kontinuerligt fält, så kan du högerklicka (kontrollklicka på Mac) på fältet i rutan Data och välja Konvertera till kontinuerligt. Dimensionen blir sedan grön i rutan Data. När du hädanefter använder den dimensionen i en vy kommer den att vara kontinuerlig. Du kan lätt ändra tillbaka genom att välja Konvertera till diskret från fältets snabbmeny i rutan Data. Du kan även konvertera ett fält i vyn till kontinuerligt när det finns på en hylla genom att välja Kontinuerligt på dess snabbmeny (högerklickar (kontrollklicka på Mac) i fältet). Fältet på hyllan blir grönt, men fältet i rutan Data är fortfarande diskret.

## Datum i flerdimensionella datakällor (kuber)

I Tableau Desktop stöds flerdimensionella datakällor (kuber) endast i Windows.

När det gäller flerdimensionella datakällor ordnas datumdimensionerna vanligtvis i hierarkier med nivåer som år, kvartal och månad. En del flerdimensionella datakällor använder dessutom tidsinformation, vilket gör det möjligt att analysera nivåer av data på olika sätt, t.ex. Månader per kvartal, helger o.s.v. De här nivåerna visas som attribut för hierarkin. Hierarkier och attribut definieras när den flerdimensionella datakällan skapas. Du kan inte ändra dem i Tableau. Nedan visas dimensionen År från en Oracle Essbase-datakälla som exempel.

![Menyn Dimensioner med alternativ för scenario, marknad, produkt och år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dates_1.png)

När du placerar ett flerdimensionellt datum på en hylla behandlas fältet som vilken annan dimension som helst. Du kan exempelvis gå nedåt, gå uppåt och så vidare.

## Andra artiklar i det här avsnittet