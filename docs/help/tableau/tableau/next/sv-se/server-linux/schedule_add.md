---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d2044839669a6f0302393d07b6fcc904950856e1296e2d642042ae5ecf888ec
title: Uppdatera data enligt ett schema
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 264cec936d0c6c86c4f80420932c173320b11164b92ab20f7bca6c708cad51b2
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera data enligt ett schema

Du kan schemalägga uppdateringsuppgifter för publicerade extraktdatakällor och publicerade arbetsböcker som ansluter till extrakt.Nya scheman kan skapas av Tableau Server administratörer på sidan Scheman.Mer information finns i [Skapa eller ändra ett schema](https://help.tableau.com/v0.0/server-linux/sv-se/schedule_manage_create.htm).

Mer information om hur du uppdaterar flödesutmatningar finns i [](https://help.tableau.com/current/server/sv-se/prep_conductor_schedule_flow_task.htm)[Schemalägga flödesuppgifter](https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_schedule_flow_task.htm).

Överväg att ge användarna behörighet att uppdatera extrakt på begäran för att undvika onödiga schemalagda uppdateringar.Mer information finns i [Uppdatera extrakt](https://help.tableau.com/current/server/sv-se/permissions_capabilities.htm) för arbetsböcker eller datakällor.

1. När du är inloggad på Tableau Server väljer du Utforska i den vänstra navigeringsrutan och väljer sedan Alla arbetsböcker eller Alla datakällor i listrutan, beroende på vilken typ av innehåll du vill uppdatera.
2. Markera kryssrutan för arbetsboken eller datakällan som du vill uppdatera och välj sedan Åtgärder > Uppdatera extrakt.
3. I dialogrutan Skapa extrakt väljer du fliken Rekommenderas och utför följande steg:
    
    1. Välj önskat schema.
    2. Om tillgängligt, ange om du vill ha en fullständig eller gradvis uppdatering.
        
        En fullständig uppdatering utförs som standard.Inkrementell uppdatering är endast tillgänglig om du har konfigurerat funktionen i Tableau Desktop eller via webbredigering i Tableau Server innan du publicerar extraktet.Mer information finns i avsnittet [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm) i Tableau-hjälpen.
    3. Klicka på knappen Schemalägg uppdatering.
        
        ![En dialogruta för att schemalägga extraktuppdateringar.](/tableau/next/sv-se/server-linux/sv-se/Img/schedule_add1.png)