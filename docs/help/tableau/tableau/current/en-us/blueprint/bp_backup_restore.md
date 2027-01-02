---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21b95c112077a4113b8221f71af500a44b362164038785f61eee25fbc8a523b1
title: Back-up and Restore
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae009e38019fdc33a95a9569fde6339e056a35f1b7d852708186be810b40af37
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Skip to main content](#main-content)

# Back-up and Restore

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

A Tableau Server administrator should perform daily backups of Tableau Server and its data. Taking these steps can help ensure that Tableau Server runs with minimum loss. You will use the Tableau Services Manager (TSM) command line tool to back up and restore Tableau data, including Tableau Server's own PostgreSQL database, which stores workbook and user metadata, data extract files, server configuration data, and log files ([Windows](https://help.tableau.com/current/server/en-us/db.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/db.htm)). As of 2018.2, both Windows and Linux versions of Tableau Server use TSM.