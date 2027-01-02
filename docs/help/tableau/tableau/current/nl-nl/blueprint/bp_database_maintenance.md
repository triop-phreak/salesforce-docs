---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bf6c24d39ed8df3e11fdb07b621db62302523447392480fb97424da03518d57
title: Databaseonderhoud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 165c831c75164808383e15f62c49d699d0d7700e3e3f706cbb874553297efee2
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databaseonderhoud

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Met databaseonderhoud maakt u ruimte vrij in de Tableau Server-implementatie door oude bestanden, inclusief logboekbestanden, tijdelijke bestanden en rijen, uit de tabel http\_requests te verwijderen. Gebruikt u Tableau Server op een gedistribueerde implementatie, voer dan het bestand [‘tsm maintenance cleanup command’](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) uit op het knooppunt waarop het TSM-controllerproces wordt uitgevoerd. Standaard bevindt de controller zich op het initiële knooppunt in het cluster ([Windows](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm)).

Opmerking: als u historische data in http\_requests nodig hebt voor auditanalyse, verplaats dan met ETL de data uit de tabel http\_requests naar een andere database voordat u de opschoonopdrachten uitvoert. Als opschoonopdrachten deel uitmaken van uw back-upscript, wordt de data in de tabel http\_requests afgekapt.