---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f916ea3feadb3066881d3f3a87917e23d84d81ca162ddef7b817de8518eb2c2
title: Record Rollups, Rollups By Lookup, and Data Loads (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rollups_rbl_data_loads.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollups_rbl_data_loads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a40458ca7a1abd67ecda9e3462a75c4410ac04f2785b573b637123091c9df40
description: Control record rollups and rollups by lookup to maximize data load performance.
products:
  - Financial Services
release: "264"
---
# Record Rollups, Rollups By Lookup, and Data Loads (Managed Package)

Control record rollups and rollups by lookup to maximize data load performance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- **[Manage Rollups to Accelerate Data Loads (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_disable_rollups.htm&release=264.0.0&type=5)**  
    Changes made through the user interface to a single Financial Account or Account Contact Relationship membership record trigger immediate RBL updates. Changes made via bulk operations or the Group Builder queue the updates which means that data loads more slowly when rollups and RBL are enabled. Before initiating insert or update operations, you can disable rollups to speed up data loading. You can control whether rollup-by-lookup rules or record rollups are queried and calculated for your org or for a specific profile or user.
- **[Force Rollup By Lookup Recalculations (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_force_rbl.htm&release=264.0.0&type=5)**  
    You can recalculate the RBL rules for your organization from the UI or by using Apex code.