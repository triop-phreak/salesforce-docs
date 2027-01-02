---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5aba18db348a4cab7ef8192cfe84b4d9af20166d9084d4a6f013cbe707b6a19
title: Backup and restore
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04e9bed000af2e1d7a32d73092ba4629416f235668c68906086922fd1e6765dc
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Skip to main content](#main-content)

# Backup and restore

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

A Tableau Server administrator should perform daily backups of Tableau Server and its data. Taking these steps can help ensure that Tableau Server runs with minimum loss. You will use the Tableau Services Manager (TSM) command line tool to back up and restore Tableau data, including Tableau Server's own PostgreSQL database, which stores workbook and user metadata, data extract files, server configuration data and log files ([Windows](https://help.tableau.com/current/server/en-gb/db.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/db.htm)). As of 2018.2, both Windows and Linux versions of Tableau Server use TSM.