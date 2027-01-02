---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a954907eef82d2e822423d24a51a1642976daac6bbc9672135fedbc262fd313a
title: Filter och LOD-uttryck
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d7288a15620c37ebae342508a9d82bba7cb7e679dfddaef305280f256fbf466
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

![En lista med filtertyper som inkluderar filter för extrakt, datakällor, kontext, dimensioner, mätvärden och tabellberäkning. ](/tableau/current/sv-se/pro/desktop/sv-se/Img/calculations_lod_filters.png)

Texten till höger visar var LOD-uttryck utvärderas i den här sekvensen.

Extraktfilter (orange) är bara relevanta om du skapar ett Tableau-extrakt från en datakälla. Filter för tabellberäkningar (mörkblå) används efter att beräkningarna körts och döljer därför markeringar utan att filtrera bort underliggande data som används i beräkningarna.

Om du är van vid SQL kan du se mätvärdesfilter som en motsvarighet till HAVING-satsen i en fråga och dimensioner som en motsvarighet till WHERE-satsen.

Beräkningar av typen FIXED används före dimensionsfilter, så om du inte gör om fälten på hyllan Filter till [Använda kontextfilter](https://help.tableau.com/current/pro/desktop/sv-se/filtering_context.htm) ignoreras de. Säg till exempel att du har följande beräkning på en hylla i en vy, tillsammans med \[Län\] på en annan hylla:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Med den här beräkningen får du fram förhållandet mellan försäljning och total försäljning för ett län.

Om du sedan placerar \[Län\] på hyllan Filter för att dölja vissa av länen påverkar filtret bara täljaren i beräkningen. Eftersom nämnaren är ett LOD-uttryck av typen FIXED dividerar det ändå försäljningen för län som fortfarande ingår i vyn med den totala försäljningen för alla län, inklusive de som filtrerats bort från vyn.

LOD-uttrycken INCLUDE och EXCLUDE beaktas efter dimensionsfiltren. Om du vill att filter ska användas på LOD-uttrycket FIXED, men inte vill använda kontextfilter, kan det vara en god idé att skriva om dem som INCLUDE- eller EXCLUDE-uttryck.