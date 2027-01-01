---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40a75dc81fa8125912520938546c429e034015a9ac3b72687f90698b59e18489
title: Optimize Recipes That Use the Local Salesforce Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_salesforce_local_optimize_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_optimize_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd09f8421776256c42c455b53da29da3e52f488113a4bc76699d781ff38ec493
description: Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.
products:
  - Cross Cloud
release: "264"
---
# Optimize Recipes That Use the Local Salesforce Connection

Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note After enabling optimization, you must run a full sync on the object to ensure all data is present.

1. In Data Manager, go to the Connections tab.
2. Under SFDC\_LOCAL, click the object that you want to optimize data syncs for.
    
    Objects that have optimized syncs enabled are noted in the Optimized for Recipe column.
    
    ![The list of SFDC\_LOCAL objects with the optimized for recipe column highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_salesforce_local_optimized_status.png)
3. On the Data Sync Settings tab, select **Optimize data sync for future runs** and save.
    
    ![The edit object dialog on the Data Sync Settings tab with optimize data sync for recipes selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_salesforce_local_optimize_recipe.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note

Optimized syncs are limited to 5 objects per org at a time.

It’s recommended that you use a sandbox environment to test this feature.