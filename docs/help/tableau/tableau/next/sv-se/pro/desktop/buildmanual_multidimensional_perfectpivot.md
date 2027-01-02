---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f88838c0a1bd7902e16ab77d63cc6067397ca67b01bdefed21520f891ea4fa2
title: Perfekt pivotering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f1ba683d75d51fdb02844a72111291c21fa5a24c7339fae48b814acc73d0d5b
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

![Ett diagram som visar vinst per delstat och produkt, segmenterat efter marknad.](/tableau/next/sv-se/pro/desktop/sv-se/Img/pivot1.png)