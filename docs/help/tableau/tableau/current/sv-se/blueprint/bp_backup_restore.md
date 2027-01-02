---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43ea6f8dc4967cbb4e647cc693e9a468987283c36c768ff4c89bd4c265f17a80
title: Säkerhetskopiering och återställning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 558162d820aed9ac419140859079b746ff490acb33fe8e2c6ae4589cd6910148
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Hoppa till huvudinnehåll](#main-content)

# Säkerhetskopiering och återställning

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

En Tableau Server-administratör bör göra dagliga säkerhetskopior av Tableau Server och dess data. Att vidta dessa åtgärder hjälper till att säkerställa att Tableau Server körs med minimala förluster. Du använder kommandoradverktyget Tableau Services Manager (TSM) för att säkerhetskopiera och återställa Tableau-data, inklusive Tableau Servers egen PostgreSQL-databas där metadata för arbetsböcker och användare, dataextraktfiler, serverkonfigurationsdata och loggfiler lagras ([Windows](https://help.tableau.com/current/server/sv-se/db.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/db.htm)). Från och med 2018.2, använder både Windows- och Linux-versionerna av Tableau Server TSM.