---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 658ee7d07559b7939d05cbc772de1d74c2701ced42baabdccbc9b99c0d15b0e7
title: Skapa utsnittsfilter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd75ac7a1ed328a2b306d181cc0c1ccb0984d40c382e901a0bcc0840a22516ba
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa utsnittsfilter

Utsnittsfilter, även kallade utsnitt eller beräkningsfilter, är dimensionsfilter som beter sig annorlunda för flerdimensionella datakällor än för relationsdatakällor.

I Tableau stöds flerdimensionella datakällor bara i Windows.

Ett utsnittsfilter finns när:

- Dimensionen som du placerar på filterhyllan inte också finns på någon annan hylla i vyn.
- Filtret är definierat för att inkludera flera värden. Exempel:
    
    ![Dialogruta för beräkningsfilter med fliken Allmänt vald och kategorierna för möbler och kontorsmaterial valda i listan över kategorier.](/tableau/current/sv-se/pro/desktop/sv-se/Img/caclfilter_1.png)

För relationsdatakällor finns det inget anmärkningsvärt med att använda ett utsnittsfilter. Tableau räknar om värdena för varje mätvärde i vyn med hjälp av de konfigurerade sammanställningarna.

Men eftersom flerdimensionella datakällor innehåller data som aggregeras i datakällan kan ingen aggregering definieras för det ”utsnitt” som dimensionsfiltret skär genom värdena för enskilda mätvärden. Tableau utför därför en summering automatiskt. Eftersom flera värden har definierats är resultatet summan av en grupp summor.

Till exempel nedanstående vy som visar vinst per region och stat.

![Ett stapeldiagram som visar vinst efter delstat och region.](/tableau/current/sv-se/pro/desktop/sv-se/Img/hve_calcfilter1.png)

Ett utsnittsfilter som inkluderar medlemmar från kvartal 3 och 4 (Q3 och Q4) i kvartalsdimensionen tillämpas sedan på data.

![En filtermeny för ett kalkylblad som visar alternativen Allmänt, Villkor, Topp, Alla, 0, 1, Kv 1, Kv 2, Kv 3 och Kv 4.](/tableau/current/sv-se/pro/desktop/sv-se/Img/hve_calcfilter2.png)

I vyn som följer är vinsten i Oregon i regionen Väst 2,567. Värdet beräknades genom att summera datavärden för Qtr3 och Qtr4.

![Ett stapeldiagram som visar vinst efter delstat med den högsta vinsten i West Oregon.](/tableau/current/sv-se/pro/desktop/sv-se/Img/hve_calcfilter3.png)

Summasymbolen (Σ) du ser på filterhyllan i vyn ovan anger att detta är ett utsnittsfilter. Om den ursprungliga aggregeringen för ett fält inte är adderad (t.ex. Antal distinkt) kan de värden du ser efter att ha använt ett utsnittfilter avvika från det förväntade.