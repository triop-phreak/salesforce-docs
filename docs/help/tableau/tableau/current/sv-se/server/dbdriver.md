---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a3f5f084fdef534fc275af56baeb22a3a91e4279ae255290316876177f78aa0
title: Databasdrivrutiner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/sv-se/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f50f02cdb90f2555685ae94378a8daf7a36c1697c09265677864b10b54f1c49a
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Hoppa till huvudinnehåll](#main-content)

# Databasdrivrutiner

Tableau-anslutningar kräver en drivrutin för att kunna prata med databasen. Innan du kan ansluta till datakällor från Tableau Server måste du installera drivrutiner för de datakällor du vill ansluta till. Du hittar länkar till och installationsanvisningar för drivrutiner för alla kopplingar som stöds på [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers).

**Viktigt:** Från och med version 2023.1.0 måste du måste installera PostgreSQL-drivrutinen om du vill använda de inbyggda [administratörsvyerna](https://help.tableau.com/current/server/sv-se/adminview.htm). Du hittar den på [sidan för nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers).

## Installera drivrutiner på en server med flera noder

Du måste installera drivrutinerna för dina datakällor på den första noden i ett Tableau Server-kluster. Om du installerar Tableau Server på flera noder måste du också installera drivrutiner på alla noder som kör någon av följande processer:

- Programserver (Vizportal)
- Bakgrundsprocessor
- Dataserver
- VizQL Server

## Stoppa servern innan drivrutinerna uppdateras

När du uppdaterar en drivrutin bör du stoppa Tableau Server innan du installerar den nya drivrutinsversionen och avinstallerar den gamla. Detta kanske inte behövs för alla drivrutiner, men genom att stoppa servern försäkrar du dig om att alla anslutningar använder den uppdaterade drivrutinen utan några konflikter.