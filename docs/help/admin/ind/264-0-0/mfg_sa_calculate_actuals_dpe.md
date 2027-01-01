---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a26c8a2bc26a84fecd036105b8e9f577ef9059a1e5d83e6ce72c4066efd88b9e
title: Data Processing Engine Template for Calculating Actuals in Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_calculate_actuals_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_calculate_actuals_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 756fdfe882d10a9d9a899949b05bceab0018b6b31ce1544075f51b314f68a9be
description: Use the data processing engine template for Sales Agreements to calculate the actual revenue and quantity for sales agreements based on the sales data that's stored in order records, transaction journal records, or custom object records. Clone and use the template as is, or customize it to suit your unique needs.
products:
  - Manufacturing
release: "264"
---
# Data Processing Engine Template for Calculating Actuals in Sales Agreements

Use the data processing engine template for Sales Agreements to calculate the actual revenue and quantity for sales agreements based on the sales data that's stored in order records, transaction journal records, or custom object records. Clone and use the template as is, or customize it to suit your unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer Editions</strong></td></tr></tbody></table>

The data processing engine job for calculating actuals is called Calculate Actual Metrics for Products. Use this definition to transform data from multiple data sources. Extend the calculation logic in the data processing engine to include custom fields or modify the calculation logic based on your business requirements.

Each Data Processing Engine run recalculates actuals from the current active orders, so re-running it is safe and produces consistent results. If you need custom calculation logic, you can modify the Data Processing Engine definition to fit your requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note When calculating actual revenue and quantity for a sales agreement with a large volume of records (e.g., more than \[approximate number\]), we recommend extending the calculation logic in the Data Processing Engine by adding a custom numeric field to the Sales Agreement Product Schedule object and configuring a formula node to rank records by SAPSId before the writeback node.