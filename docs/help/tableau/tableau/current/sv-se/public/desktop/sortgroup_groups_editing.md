---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7d7e13466cce99d6b65764dacc03f349c7a660640bf0a2b716d027d8be5c725
title: Färga en vy med hjälp av grupper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5111d209276d9710acf4b6ef844f117187a5f5dc4b40212fc23e3d07cac08c03
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Färga en vy med hjälp av grupper

Förutom att korrigera datafel och kombinera dimensioner kan du visuellt identifiera grupper som har relaterade markeringar genom att välja dem direkt. Den här tekniken är väldigt användbar när du arbetar med ett punktdiagram eller en vy som inte har rubriker som kan väljas när gruppen definieras.

1. Tryck på och håll tangenten CTRL eller Shift nedtryckt på tangentbordet för att välja en eller flera markeringar i vyn. Använd tangenten Shift på en Mac.
2. Gör något av följande för att skapa en grupp:
    
    - För Tableau Desktop klickar du på knappen Grupp ![En bilageikon i form av ett gem och en snabbmenyikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc1.png) i verktygsfältet eller högerklickar och väljer Grupp.
    - För Tableau Server eller Tableau Cloud ska du klicka på ikonen Grupp på verktygstipset.
    
    ![Ett punktdiagram med två grupper med datapunkter, en nere till vänster och en uppe till höger, med en markerad ikon för bifogad fil.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc14.png)

De valda markeringarna grupperas och alla andra medlemmar kombineras till en kategori med namnet ”Övrigt”. Det nya gruppfältet läggs automatiskt till i Färg. Se [Inkludera en Övrigt-grupp](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_groups_creating.htm#Include) för mer information om att gruppera fält med hjälp av Övrigt.

![Ett punktdiagram som visar förhållandet mellan vinst och försäljning, uppdelat efter underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc15.png)

**Obs!** Om det redan fanns fält på Färg flyttas de till Detalj och ersätts med gruppfältet.

När du skapar grupper genom att välja markeringar är det möjligt att de representerar flera olika dimensioner. Du kan till exempel ha ett punktdiagram som visar försäljning och vinst per region och underkategori. I det här fallet representerar ett urval av markeringarna medlemmar av både dimensionerna region och underkategori. När urvalet representerar flera olika dimensioner kan du använda menyn Grupp för att gruppera på Alla dimensioner eller på en specifik dimension.

![Ett punktdiagram med ett verktygstips som visar alternativ för bifogade filer.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc16.png)

I exemplet ovan representerar de fem valda markeringarna en region och följande kombinationer av underkategorier.

- West, Copiers
- West, Binders
- West, Accessories
- East, Copiers
- Central, Copiers
- South, Art
- South, Envelopes
- South, etiketter
- West, Envelopes
- West, etiketter

Vyerna nedan visar resultaten av att gruppera dessa mätvärden på Alla dimensioner, Underkategori och Region.

<table class="table--plain"><tbody><tr><th>Alla dimensioner</th><th>Underkategori</th><th>Region</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/ad-hoc17.png" alt="Ett punktdiagram som visar förhållandet mellan vinst och försäljning, uppdelat efter underkategori."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/ad-hoc18.png" alt="Ett punktdiagram med två grupper med datapunkter."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/ad-hoc19.png" alt="Ett punktdiagram är en visuell representation av korrelationen mellan vinst och försäljning, med färgkodade regionala skillnader."></td></tr><tr><td style="vertical-align: top;">De fem olika markeringarna kombineras och resten av dem läggs till i en kategori med namnet ”Övrigt”.</td><td style="vertical-align: top;">Alla markeringar som är associerade med någon av de tre underkategorierna kombineras och allt annat läggs till i en kategori med namnet ”Övrigt”.</td><td style="vertical-align: top;">Alla markeringar som är associerade med de fyra regionerna kombineras och allt annat läggs till i en kategori med namnet ”Övrigt”.</td></tr></tbody></table>