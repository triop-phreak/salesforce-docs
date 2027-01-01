---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c367b8440973197ffd9324195c581e03dbb7b4dad9d41bb3288ad5103a57ff
title: Pre-Pull Data for Recipes with Data Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df6a027a2b952e57d5cf47ff72964d8c749a95c7bd06d37bd3d0b9c69b90b0e
description: Use data sync to decouple the extract of data from your recipes and sync this data to Salesforce Data Pipelines on a separate schedule. By scheduling sync from Salesforce and remote systems ahead of time, your recipes have less to do and run faster. To lighten the load even more, Salesforce Data Pipelines can sync supported local Salesforce data incrementally by default, meaning that only data that’s changed gets synced.
products:
  - Cross Cloud
release: "264"
---
# Pre-Pull Data for Recipes with Data Sync

Use data sync to decouple the extract of data from your recipes and sync this data to Salesforce Data Pipelines on a separate schedule. By scheduling sync from Salesforce and remote systems ahead of time, your recipes have less to do and run faster. To lighten the load even more, Salesforce Data Pipelines can sync supported local Salesforce data incrementally by default, meaning that only data that’s changed gets synced.

## Use Data Sync with Recipes

Recipes can use data previously synced to Salesforce Data Pipelines or unsynced, direct data. For help with understanding when to use data sync or direct data, see [Pull Data Directly into Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_direct_data.htm&release=264.0.0&type=5 "Direct data for recipes in Salesforce Data Pipelines lets your recipes access data in Salesforce objects that you don’t sync. When you use direct data, the latest data is pulled directly from the Salesforce object with each recipe run, bypassing the data sync step. Direct data is designed to access a small number of objects instead of optimizing for performance as is the case with data sync connected objects. After you decide to use direct data, you can use it in recipes, add filtering, and switch the data to be connected instead."). To expand the synced data available when you build and run a recipe, [add objects and fields to data sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_add_objects_fields_to_replication_replication.htm&release=264.0.0&type=5 "As your analytics and business needs change, the data synced to Salesforce Data Pipelines change, too. Add, remove, and change the settings for the objects and fields included in data sync.").

Schedule your recipe data objects for incremental syncs, periodic full syncs, and full syncs. Incremental syncs run faster because they extract only the latest changes to the Salesforce object. Changes to the datasets and Salesforce objects always trigger a full sync to keep your data accurate. For more information, see [Configure Incremental Sync for Salesforce Data](https://help.salesforce.com/s/articleView?id=xcloud.sdp_extract_data_incrementally_in_replication.htm&release=264.0.0&type=5 "Before you run or schedule data sync, specify whether the sync extracts incremental changes or all records from each Salesforce object. By default, Salesforce Data Pipelines performs an incremental sync. An incremental sync runs faster because it extracts only the latest changes to the Salesforce object.").

- **[Add, Remove, and Manage the Objects and Fields That Sync to Salesforce Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_add_objects_fields_to_replication_replication.htm&release=264.0.0&type=5)**  
    As your analytics and business needs change, the data synced to Salesforce Data Pipelines change, too. Add, remove, and change the settings for the objects and fields included in data sync.
- **[Configure Incremental Sync for Salesforce Data](https://help.salesforce.com/s/articleView?id=xcloud.sdp_extract_data_incrementally_in_replication.htm&release=264.0.0&type=5)**  
    Before you run or schedule data sync, specify whether the sync extracts incremental changes or all records from each Salesforce object. By default, Salesforce Data Pipelines performs an incremental sync. An incremental sync runs faster because it extracts only the latest changes to the Salesforce object.