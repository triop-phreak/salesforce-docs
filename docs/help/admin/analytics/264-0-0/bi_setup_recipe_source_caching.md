---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17780fa5ef5f4d3db63f18b0ecf968d3e8b48bce4671c57719dccadcac0220d7
title: Disable Input Caching for Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_recipe_source_caching.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_recipe_source_caching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b0b27208ba33936cf85d7512ad7809d15343e68c8800a8a223aa18de74c6e7
description: When you first run a recipe, Data Prep caches the input data, storing a copy of the source data in cached files, by default. To save time during subsequent recipe runs, Data Prep uses the cached data instead of extracting the same data again. To use input caching, the recipe must extract data from all fields in the source.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Disable Input Caching for Recipes

When you first run a recipe, Data Prep caches the input data, storing a copy of the source data in cached files, by default. To save time during subsequent recipe runs, Data Prep uses the cached data instead of extracting the same data again. To use input caching, the recipe must extract data from all fields in the source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <a href="https://help.salesforce.com/articleView?id=bi_tutorials.htm&amp;language=en_US" target="_blank"><strong>Developer</strong> Edition</a></td></tr></tbody></table>

When the option is enabled, recipe runtime varies based on whether the source data is cached and the cache is used. If the recipe doesn’t extract data from all fields in the source, caching doesn’t happen. If the data is older than 45 days, the disk usage exceeds 70%, or the source data changed since the last recipe run, cached data isn’t used. If needed, you can disable input caching to get more consistent recipe runtimes.

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select **Disable Recipe Input Dataset Caching**.
3. To have more consistent recipe runtimes, you can disable this option.
    
    ![The Disable Recipe Input Dataset Caching option appears under Analytics Settings in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_setup_recipes_inputCaching.png)
4. Click **Save**.