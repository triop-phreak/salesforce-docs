---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9044210875d32fadcbd7d3708d1d18d2adfba4c462ae6adf4e610a36ff9bb177
title: Best Practices
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/migration_sdk/docs/best_practices.md
canonical_url: https://help.tableau.com/current/api/migration_sdk/en-us/docs/best_practices.html
source_site: help.tableau.com
content_type: documentation
content_hash: c86d4dbb0aa3aeb10bc6be656ac7c5b1f1f9166d321e2d75e7e170fc9b43245c
description: Documentation for the Tableau Migration SDK
---
# Best Practices

  

🕐 _2 min read_

Before your migration to Tableau Cloud, we recommend that you follow the steps in this topic to ensure best practices in both the migration itself and in using Tableau Cloud long term.

- Use the [Tableau Cloud Migration Technical Readiness Assessment Accelerator](https://exchange.tableau.com/products/921) to determine if you’re a good fit for a Cloud migration.
- [Remove Stale Content](https://help.tableau.com/current/server/en-us/adminview-stale-content.htm) (delete if older than N days w/o access) before migration.
- Centralize on [Published Data Sources](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm).
- Set Permissions at the Group and Project level and [lock Project Permissions](https://help.tableau.com/current/server/en-us/permissions_projects.htm)
- Move local files to a Cloud-accessible location to avoid using Bridge resources for local files.
- Extract all .csv/.excel files. Tableau Cloud doesn’t support live connections to local files. Bridge is required to connect to those local files.
- Review and understand your environment using [Admin Insights](https://help.tableau.com/current/online/en-us/adminview_insights.htm).
- Review Tableau cloud storage limitations. Certain Tableau content types have storage capacity limitations on Tableau Cloud. For more information about these limitations, see [Tableau Cloud Site Capacity](https://help.tableau.com/current/online/en-us/to_site_capacity.htm).
- Allocate enough free space for a successful migration. Encrypted extracts require three times their size on Tableau Server for encryption and decryption processes.