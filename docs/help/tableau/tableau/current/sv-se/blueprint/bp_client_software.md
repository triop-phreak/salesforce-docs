---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1e8c08851368333907d93d3ce443e433024ce9141dc9e2c22446be287803249
title: Driftsättning av Tableau Desktop och Tableau Prep Builder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f821b79cf547dead80bd636db8415d1da767fbc7980efe411bdbdb40e3927476
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättning av Tableau Desktop och Tableau Prep Builder

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Administratörer distribuerar och installerar [Tableau Desktop och Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm) för Creator-licensierade användare.Om du väljer att skapa ett installationspaket kan du anpassa installationen utan uppmaningar till slutanvändaren under installationsprocessen.När du installerar Tableau Desktop eller Tableau Prep Builder på en Windows- eller Mac-dator finns redan standardanslutningar till databaser installerade.En komplett lista med standarddrivrutiner finns i [Innan du installerar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_intro.htm).Om du föredrar att några eller alla dessa drivrutiner inte ska installeras kan du anpassa listan i rutan Customize (Anpassa) i installationsprogrammet för Tableau Desktop.Om det behövs [ytterligare drivrutiner](http://tableau.com/sv-se/support/drivers) utöver de som är standard måste de installeras på de enskilda datorerna.

Stöd för virtuella datorer ger dig möjlighet att optimera dina installationer av Tableau för icke-beständiga virtuella datorer eller för datorer som regelbundet ombildas.När stödet för virtuella datorer är aktiverat avaktiveras produktnycklar för Tableau-licenser eller inloggningsbaserad licenshantering automatiskt. Det sker efter en förutbestämd tidsperiod om Tableau Desktop eller Tableau Prep Builder inte kan ansluta till en Tableau-baserad tjänst som bekräftar att licensen är giltig.Det innebär att du inte behöver uppdatera eller avaktivera när du använder produktnycklar för Tableau-licenser eller inloggningsbaserad licenshantering.För datorer som använder produktnycklar för Tableau-licenser är kravet att regelbundet ansluta till internet.Kravet för virtuella datorer med inloggningsbaserad licenshantering är att kommunicera med Tableau Server.Du hittar mer information i [Konfigurera stöd för virtuella datorer](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_license_deactivate.htm).

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

Vi rekommenderar att du använder inloggningsbaserad licenshantering för att minska det maximala antalet aktiveringsfel, förbättra användarupplevelsen för virtuella datorer och slippa hantera produktnycklar.  

När du använder inloggningsbaserad licenshantering kan du visa Tableau Desktop\-användning på Tableau Server med hjälp av en standardadministrationsvy.När du använder produktnycklar kan du installera och konfigurera licensrapportering för Tableau Desktop med hjälp av instruktionerna i [Hantera Tableau Desktop\-licensanvändning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm). Du kan fortsätta att konfigurera servern enligt beskrivningen i avsnittet om licensspårning.