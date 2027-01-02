---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18d3854bfe64ab3286b2cf94c462b16b5b4f0276a5dead1034b34f5ed2d42fd4
title: Starta en uppdateringsuppgift manuellt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e233dcf15d2778aba086c7c8ab31a4cdd45dbab5135b67420b4bb306b7bd6e1
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Hoppa till huvudinnehåll](#main-content)

# Starta en uppdateringsuppgift manuellt

Du kan uppdatera dataextrakt som ligger hos de flesta molndataleverantörer direkt Tableau Cloud. Du kan köra en uppdatering från Tableau Bridge för datakällor som du har konfigurerat där.

Om en datakälla har schemalagda uppdateringar påverkas inte schemat av en manuell uppdatering.

## Kör en uppdatering i Tableau Cloud

1. Logga in på Tableau Cloud\-platsen där datakällan har publicerats.
2. Välj ikonen Fler åtgärder (…) intill datakällan som du vill uppdatera på sidan Datakälla och välj sedan Uppdatera extrakt nu i menyn.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/data_source_refresh_manual_221x707.png)
3. Under Uppdatera extrakt nu klickar du på Inkrementell uppdatering eller Fullständig uppdatering.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/data_source_refresh_now_617x132.png)

Inkrementell uppdatering

Det här alternativet hämtar och lägger endast till nya data till extraktet, vilket minskar nedladdningstiden.

Fullständig uppdatering

Det här alternativet bygger om hela dataextraktet från grunden, vilket kan ta längre tid och vara väldigt resurskrävande för databasen.

**Obs!** För datakällor med schemalagda uppdateringar kan platsadministratörer starta en uppdatering från menyn Åtgärder på sidan Uppgifter > Extraktuppdateringar.

## Kör en uppdatering i Tableau Bridge-klienten

Öppna Tableau Bridge från Windows-systemfältet och välj ikonen Kör nu (![](/tableau/current/sv-se/online/sv-se/Img/to_sync_runnow_icon.png)) för datakällan.