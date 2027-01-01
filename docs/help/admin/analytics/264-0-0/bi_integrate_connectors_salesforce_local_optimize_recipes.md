---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85aaabddec131359c6ed9e9c7217d009af351659e16602b5fa234149db96a991
title: Optimize Recipes That Use the Local Salesforce Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local_optimize_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_optimize_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db4ac68ffff42908208a16e202943db021eb859482ca5b308cb010ee383c5f95
description: Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Optimize Recipes That Use the Local Salesforce Connection

Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note After enabling optimization, you must run a full sync on the object to ensure all data is present.

1. In Data Manager, go to the Connections tab.
2. Under SFDC\_LOCAL, click the object that you want to optimize data syncs for.
    
    Objects that have optimized syncs enabled are noted in the Optimized for Recipe column.
    
    ![The list of SFDC\_LOCAL objects with the optimized for recipe column highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_salesforce_local_optimized_status.png)
3. On the Data Sync Settings tab, select **Optimize data sync for future runs** and save.
    
    ![The edit object dialog on the Data Sync Settings tab with optimize data sync for recipes selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_salesforce_local_optimize_recipe.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

Optimized syncs are limited to 5 objects per org at a time.

It’s recommended that you use a sandbox environment to test this feature.