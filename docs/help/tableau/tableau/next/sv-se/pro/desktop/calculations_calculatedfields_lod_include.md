---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c88c317c06b89cd5acd4e8dbe457ef43d620c90d2d7c2cf55e46d1ad7a91648f
title: LOD-uttryck av typen INCLUDE
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9436e47da4ba55d81f3664d75c7f276d16f856d75c3dc63c7a7c81229b83b9a7
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# LOD-uttryck av typen INCLUDE

LOD-uttrycket INCLUDE beräknar värden med hjälp av de angivna dimensionerna, utöver de dimensioner som redan finns i vyn.

LOD-uttrycket INCLUDE är användbart när du vill köra beräkningar på mycket detaljerad nivå i databasen och sedan aggregera om och visa på en mindre detaljerad nivå i vyn. Fält som bygger på LOD-uttrycket INCLUDE ändras efterhand som du lägger till eller tar bort dimensioner i vyn.

## Exempel 1

Följande LOD-uttryck av typen INCLUDE beräknar den totala försäljningen per kund:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

När beräkningen placeras på hyllan Rader, aggregeras som AVG och dimensionen \[Region\] placeras på hyllan Kolumner visar vyn det genomsnittliga kundförsäljningsbeloppet per region:

![Ett stapeldiagram som visar genomsnittlig försäljning per kund per region.](/tableau/next/sv-se/pro/desktop/sv-se/Img/calculations_lod_include_ex1.png)

Om \[Sales\]-mätvärdet därefter dras till hyllan Rader så visar resultatet på skillnaden mellan summan av försäljning (någonstans mellan 390 000 och 700 000 USD per region) och genomsnittlig försäljning per kund (mellan 750 och 1100 USD per region):

![Stapeldiagram över genomsnittlig försäljning per kund och total försäljning per region.](/tableau/next/sv-se/pro/desktop/sv-se/Img/calculations_lod_include_ex1part2.png)

## Exempel 2

Följande LOD-uttryck av typen INCLUDE beräknar försäljningssumman per län:

`{ INCLUDE [State] : SUM(Sales)}`

Skriv in beräkningen direkt i hyllan Rader och ändra därefter aggregeringen till AVG med fältets snabbmeny. Den resulterande vyn ger genomsnittet av försäljningssumman efter delstat i olika kategorier.

![Ett stapeldiagram som visar genomsnittlig försäljning per kategori.](/tableau/next/sv-se/pro/desktop/sv-se/Img/calculations_lod_include_ex2a.png)

Vyn kan ytterligare förbättras genom att lägga till \[Segment\] till Kolumner och därefter kopiera ad-hoc-beräkningen från Rader till Etikett (med Ctrl+dra). I bilden nedan drog vi även Segment till Färg och redigerade därefter färgerna för en estetisk effekt. Nu kan vi se hur den genomsnittliga summan av försäljning per delstat varierar för olika kategorier och segment.

![Ett stapeldiagram som visar genomsnittlig försäljning per segment och kategori.](/tableau/next/sv-se/pro/desktop/sv-se/Img/calculations_lod_include_ex2.png)