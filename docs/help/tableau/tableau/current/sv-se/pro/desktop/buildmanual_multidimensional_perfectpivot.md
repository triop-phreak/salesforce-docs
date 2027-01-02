---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7845ebcdec7dec5cef38181325eebd7b55ca7eb115b78b519aafd0a82b1af269
title: Perfekt pivotering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a1b0e7227b42d12176b43239113dc5f49288132ca22d78d1e66c044958372dc
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Perfekt pivotering

**Obs!** Följande gäller bara vissa flerdimensionella datakällor.

Med perfekt pivotering avses i Tableau när du arbetar med hierarkier på följande sätt:

- När du använder olika detaljnivåer, inklusive överhoppade nivåer (till exempel land och stad, men inte kommun).
- När du använder olika detaljnivåer på olika arbetsbladshyllor samtidigt (till exempel produktfamilj på hyllan Kolumner och produktavdelning på hyllan Färg).
- När du använder olika detaljnivåer i oordning (till exempel kvartal före år).

I följande vy har hierarkin Marknad till exempel delats upp för att visa Län som rader och Region som färg.

![Ett diagram som visar vinst per delstat och produkt, segmenterat efter marknad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/pivot1.png)