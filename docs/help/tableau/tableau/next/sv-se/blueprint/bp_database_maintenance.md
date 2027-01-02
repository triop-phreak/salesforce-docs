---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36e7aae73b323db27a33e06777c8abbfdacd1d9146e6fcc4606873691e20f333
title: Databasunderhåll
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/v0.0/blueprint/sv-se/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0006a2e3821dd6f9769a5c1a75813b15798b6c96360213cd8e7881467a87d43
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Hoppa till huvudinnehåll](#main-content)

# Databasunderhåll

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

Databasunderhåll skapar fritt utrymme på Tableau Server-driftsättningen genom att radera gamla filer, som loggfiler, temp-filer och rader i tabellen http\_requests. Om du kör Tableau Server på en distribuerad driftsättning ska du köra [kommandot tsm maintenance cleanup](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) på den nod som kör processen för TSM-styrenheten. Som standard finns styrenheten på den initiala noden i klustret ([Windows](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm)).

Obs! Om du behöver historiska data från http\_requests för granskningsanalys ska du extrahera, omvandla och läsa in data från tabellen http\_requests till en annan databas innan du kör några rensningskommandon. Om rensningskommandon ingår i ditt säkerhetskopieringsskript är data i tabellen http\_requests trunkerad.