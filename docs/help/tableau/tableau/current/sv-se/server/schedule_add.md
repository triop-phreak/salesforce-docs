---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00d3fc023bb25dd3e169897bbd56a43e94cd3b90d66eb6fcdc20831ab850aa8d
title: Uppdatera data enligt ett schema
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/schedule_add.md
canonical_url: https://help.tableau.com/current/server/sv-se/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ebfcebb6c366d51db6cc18afe73c18985e8cf177c2de06f3c89fd9929b05404
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera data enligt ett schema

Du kan schemalägga uppdateringsuppgifter för publicerade extraktdatakällor och publicerade arbetsböcker som ansluter till extrakt.Nya scheman kan skapas av Tableau Server administratörer på sidan Scheman.Mer information finns i [Skapa eller ändra ett schema](https://help.tableau.com/current/server/sv-se/schedule_manage_create.htm).

Mer information om hur du uppdaterar flödesutmatningar finns i [](https://help.tableau.com/current/server/sv-se/prep_conductor_schedule_flow_task.htm)[Schemalägga flödesuppgifter](https://help.tableau.com/current/server/sv-se/prep_conductor_schedule_flow_task.htm).

Överväg att ge användarna behörighet att uppdatera extrakt på begäran för att undvika onödiga schemalagda uppdateringar.Mer information finns i [Uppdatera extrakt](https://help.tableau.com/current/server/sv-se/permissions_capabilities.htm) för arbetsböcker eller datakällor.

1. När du är inloggad på Tableau Server väljer du Utforska i den vänstra navigeringsrutan och väljer sedan Alla arbetsböcker eller Alla datakällor i listrutan, beroende på vilken typ av innehåll du vill uppdatera.
2. Markera kryssrutan för arbetsboken eller datakällan som du vill uppdatera och välj sedan Åtgärder > Uppdatera extrakt.
3. I dialogrutan Skapa extrakt väljer du fliken Rekommenderas och utför följande steg:
    
    1. Välj önskat schema.
    2. Om tillgängligt, ange om du vill ha en fullständig eller gradvis uppdatering.
        
        En fullständig uppdatering utförs som standard.Inkrementell uppdatering är endast tillgänglig om du har konfigurerat funktionen i Tableau Desktop eller via webbredigering i Tableau Server innan du publicerar extraktet.Mer information finns i avsnittet [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm) i Tableau-hjälpen.
    3. Klicka på knappen Schemalägg uppdatering.
        
        ![En dialogruta för att schemalägga extraktuppdateringar.](/tableau/current/sv-se/server/sv-se/Img/schedule_add1.png)