---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28de57f908aa32c51ad1fe0279fa4b91bc7bc5edc2d4a4b2572fefc7c6181e40
title: Starta en uppdateringsuppgift manuellt
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68cb8f613932aaf2a5302b68007728b86a657f089e59cc38850f4546b1ccd436
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Hoppa till huvudinnehåll](#main-content)

# Starta en uppdateringsuppgift manuellt

Du kan uppdatera dataextrakt som ligger hos de flesta molndataleverantörer direkt Tableau Cloud. Du kan köra en uppdatering från Tableau Bridge för datakällor som du har konfigurerat där.

Om en datakälla har schemalagda uppdateringar påverkas inte schemat av en manuell uppdatering.

## Kör en uppdatering i Tableau Cloud

1. Logga in på Tableau Cloud\-platsen där datakällan har publicerats.
2. Välj ikonen Fler åtgärder (…) intill datakällan som du vill uppdatera på sidan Datakälla och välj sedan Uppdatera extrakt nu i menyn.
    
    ![](/tableau/next/sv-se/online/sv-se/Img/data_source_refresh_manual_221x707.png)
3. Under Uppdatera extrakt nu klickar du på Inkrementell uppdatering eller Fullständig uppdatering.
    
    ![](/tableau/next/sv-se/online/sv-se/Img/data_source_refresh_now_617x132.png)

Inkrementell uppdatering

Det här alternativet hämtar och lägger endast till nya data till extraktet, vilket minskar nedladdningstiden.

Fullständig uppdatering

Det här alternativet bygger om hela dataextraktet från grunden, vilket kan ta längre tid och vara väldigt resurskrävande för databasen.

**Obs!** För datakällor med schemalagda uppdateringar kan platsadministratörer starta en uppdatering från menyn Åtgärder på sidan Uppgifter > Extraktuppdateringar.

## Kör en uppdatering i Tableau Bridge-klienten

Öppna Tableau Bridge från Windows-systemfältet och välj ikonen Kör nu (![](/tableau/next/sv-se/online/sv-se/Img/to_sync_runnow_icon.png)) för datakällan.