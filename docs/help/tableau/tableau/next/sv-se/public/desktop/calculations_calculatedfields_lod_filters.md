---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e84e0e7f9e0c92b28d89425509036da5f50675f98eb6013139ad2cbb86b18cb7
title: Filter och LOD-uttryck
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 025d8827ab8c61496e8db7823733396c925132f81eb3a5c194f8ad204c8eb5cf
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Filter och LOD-uttryck

Det finns många olika sorters filter i Tableau och de används i följande ordning, uppifrån och ned.

![En lista med filtertyper som inkluderar filter för extrakt, datakällor, kontext, dimensioner, mätvärden och tabellberäkning. ](/tableau/next/sv-se/public/desktop/sv-se/Img/calculations_lod_filters.png)

Texten till höger visar var LOD-uttryck utvärderas i den här sekvensen.

Extraktfilter (orange) är bara relevanta om du skapar ett Tableau-extrakt från en datakälla. Filter för tabellberäkningar (mörkblå) används efter att beräkningarna körts och döljer därför markeringar utan att filtrera bort underliggande data som används i beräkningarna.

Om du är van vid SQL kan du se mätvärdesfilter som en motsvarighet till HAVING-satsen i en fråga och dimensioner som en motsvarighet till WHERE-satsen.

Beräkningar av typen FIXED används före dimensionsfilter, så om du inte gör om fälten på hyllan Filter till [Använda kontextfilter](https://help.tableau.com/v0.0/public/desktop/sv-se/filtering_context.htm) ignoreras de. Säg till exempel att du har följande beräkning på en hylla i en vy, tillsammans med \[Län\] på en annan hylla:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Med den här beräkningen får du fram förhållandet mellan försäljning och total försäljning för ett län.

Om du sedan placerar \[Län\] på hyllan Filter för att dölja vissa av länen påverkar filtret bara täljaren i beräkningen. Eftersom nämnaren är ett LOD-uttryck av typen FIXED dividerar det ändå försäljningen för län som fortfarande ingår i vyn med den totala försäljningen för alla län, inklusive de som filtrerats bort från vyn.

LOD-uttrycken INCLUDE och EXCLUDE beaktas efter dimensionsfiltren. Om du vill att filter ska användas på LOD-uttrycket FIXED, men inte vill använda kontextfilter, kan det vara en god idé att skriva om dem som INCLUDE- eller EXCLUDE-uttryck.