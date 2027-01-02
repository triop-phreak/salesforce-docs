---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5b3b8ce837e0a8af4393f978d8eaccb9bd58aef1489250e9ebc01db7ad0597c
title: Databasdrivrutiner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99e5ea6f9a34e46b9a4a39e4c81e9061343b0c84a5e654373cbba8542022a15f
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Hoppa till huvudinnehåll](#main-content)

# Databasdrivrutiner

Tableau-anslutningar kräver en drivrutin för att kunna prata med databasen. Innan du kan ansluta till datakällor från Tableau Server måste du installera drivrutiner för de datakällor du vill ansluta till. Du kan hitta information om stödda datakällor för Tableau Server på Linux på sidan med [Tableau Server tekniska specifikationer](https://www.tableau.com/sv-se/products/techspecs#server). Du hittar länkar till och installationsanvisningar för drivrutiner för alla kopplingar som stöds på [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers).

**Viktigt:** Du måste installera PostgreSQL-drivrutinen om du vill använda de inbyggda [administratörsvyerna](https://help.tableau.com/current/server-linux/sv-se/adminview.htm). Du hittar den på [sidan för nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers).

## Installera drivrutiner på en server med flera noder

Du måste installera drivrutinerna för dina datakällor på den första noden i ett Tableau Server-kluster. Om du installerar Tableau Server på flera noder måste du också installera drivrutiner på alla noder som kör någon av följande processer:

- Programserver (Vizportal)
- Bakgrundsprocessor
- Dataserver
- VizQL Server

## Stoppa servern innan drivrutinerna uppdateras

När du uppdaterar en drivrutin bör du stoppa Tableau Server innan du installerar den nya drivrutinsversionen och avinstallerar den gamla. Detta kanske inte behövs för alla drivrutiner, men genom att stoppa servern försäkrar du dig om att alla anslutningar använder den uppdaterade drivrutinen utan några konflikter.