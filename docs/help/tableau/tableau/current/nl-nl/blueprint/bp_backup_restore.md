---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7749a8642c72889b48a8d10498571bd979b350b38c285273dee9874122f5313b
title: Back-up maken en herstellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0d2534e195fd4b59a780299e07b5b45c219bebf691a6ecc4355a8f8a2a0b41b
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Back-up maken en herstellen

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Een Tableau Server-beheerder moet dagelijks back-ups maken van Tableau Server en de data. Als u deze stappen uitvoert, kunt u ervoor zorgen dat Tableau Server met minimaal verlies draait. U gebruikt het opdrachtregelprogramma Tableau Services Manager (TSM) om een back-up te maken van Tableau-data en deze te herstellen, inclusief de eigen PostgreSQL-database van Tableau Server, waarin metadata van werkmappen en gebruikers, data-extractbestanden, serverconfiguratiedata en logboekbestanden worden opgeslagen ([Windows](https://help.tableau.com/current/server/nl-nl/db.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/db.htm)). Vanaf 2018.2 gebruiken zowel de Windows- als Linux-versies van Tableau Server TSM.