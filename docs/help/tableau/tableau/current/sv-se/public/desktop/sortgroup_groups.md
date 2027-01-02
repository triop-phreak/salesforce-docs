---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c01e9518581ef0f310c15df5a2c1bcca3d6cbead8dd553dcdbe47df953335b15
title: Korrigera datafel eller kombinera dimensionsmedlemmar genom att gruppera dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e64379dbd500213635e2fa747bfa7cf15afcdd885e43e64191e7f5a56645aae4
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Korrigera datafel eller kombinera dimensionsmedlemmar genom att gruppera dina data

Om du använder grupper för att korrigera datafel (till exempel för att kombinera ”CA” och ”Kalifornien”) eller för att kombinera dimensionsmedlemmar (till exempel för att kombinera regionerna ”Öst” och ”Väst”) är det enklaste alternativet att välja rubriker i vyn.

1. Tryck och håll in CTRL eller Shift på tangentbordet för att välja flera rubriker i vyn. På en Mac trycker och håller du in Command-tangenten.
2. Gör något av följande om du vill skapa en grupp:
    
    - På Tableau Desktop, klickar du på Grupp\-knappen ![En bilageikon i form av ett gem och en snabbmenyikon.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc1.png) på verktygsfältet, högerklickar och väljer Grupp eller klickar på Grupp\-ikonen i verktygstipset.
    - På Tableau Server eller Tableau Cloud klickar du på ikonen Grupp på verktygstipset.
    
    ![Ett stapeldiagram med två rader och tre kolumner. Den första kolumnen är märkt Underkategori och innehåller värden för tillbehör, utrustning, konst, pärmar](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc2.png)

De valda medlemmarna kombineras till en enskild medlem. I det här exemplet visar vyn nu SUM(Sales) för alla pärmar, kuvert och spännen som en enda markering. En standard skapas automatiskt med hjälp av de kombinerade medlemsnamnen. Dimensionen för hyllan Rader eller Kolumner byts ut mot det nya grupperade fältet.

![Ett stapeldiagram med två kolumner. Den första kolumnen är märkt Underkategori och innehåller produktens underkategorier. Den andra kolumnen är märkt Försäljning och innehåller försäljningssumman för varje underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/ad-hoc3.png)