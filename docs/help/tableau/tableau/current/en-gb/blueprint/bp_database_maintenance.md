---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcc61223e38b4f32230d7b207409a077f1359617050c9699ef7635fd8a32abc4
title: Database Maintenance
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abd1cbe84cd0d93425c988d4a6c0d2b35068e1d10fc77ae6fc4bb5948caee8dc
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Skip to main content](#main-content)

# Database Maintenance

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

Database maintenance creates free space on the Tableau Server deployment by deleting old files, including log files, temp files and rows from the http\_requests table. If you are running Tableau Server on a distributed deployment, run the [tsm maintenance cleanup command](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) on the node that is running the TSM Controller process. By default, the controller is on the initial node in the cluster ([Windows](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/cli_maintenance_tsm.htm)).

Note: If you need historical data in http\_requests for audit analysis, ETL the data from the http\_requests table to another database prior to executing the cleanup commands. If cleanup commands are part of your backup script, data in the http\_requests table is truncated.