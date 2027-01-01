---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc71de1f29f85a390e71ebda314c589c50f2e116ef80a2699b071dbb2ba7c967
title: Running Cacheable API Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_cacheable_api_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_cacheable_api_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c70cb174077c8a98300ba6b1a067f97665e12da96e9c7b85ee4c49e6ffcceb
description: This section describes each ​Salesforce Industries Communications, Media, and Energy Cacheable API job.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running Cacheable API Jobs

This section describes each ​Salesforce Industries Communications, Media, and Energy Cacheable API job.

To go to the Vlocity CMT Administration EPC jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg), or click the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) and then click the **Vlocity CME Admin** app.
2. Click **Vlocity CMT Administration**.
3. Under Admin Console, click **Cacheable API Jobs**.
4. Next to the Cacheable API job that you want to run, click **Start**.

- **[Load API Metadata](https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm&release=264.0.0&type=5)**  
    This populates the Vlocity API Metadata table as part of Digital Commerce Cache Management.
- **[Populate API Cache](https://help.salesforce.com/s/articleView?id=ind.comms_populate_api_cache.htm&release=264.0.0&type=5)**  
    This job processes existing data and populates the API cache as part of Digital Commerce Cache Management.
- **[Create Pseudo Orders Pool for Basket API](https://help.salesforce.com/s/articleView?id=ind.comms_create_pseudo_orders_pool_for_basket_api.htm&release=264.0.0&type=5)**  
    This job creates a number of pseudo orders specified with the CacheAPI.BasketAPIPoolSizeCPQ Configuration Settings Reference custom setting. These orders are used when creating a cart from the basket for cache miss scenarios to improve the cache miss performance.
- **[Delete Pseudo Records](https://help.salesforce.com/s/articleView?id=ind.comms_delete_pseudo_records_cmt_4644.htm&release=264.0.0&type=5)**  
    This job cleans the pseudo records (accounts and orders) created and used internally by the Digital Commerce APIs.
- **[Delete Expired API Cache](https://help.salesforce.com/s/articleView?id=ind.comms_delete_expired_api_cache.htm&release=264.0.0&type=5)**  
    This will clear expired cached API records created earlier than today.
- **[Regenerate Cached API Records](https://help.salesforce.com/s/articleView?id=ind.comms_regenerate_cached_api_records.htm&release=264.0.0&type=5)**  
    This job re-generates the cached API response objects.
- **[Migrate Cache Records](https://help.salesforce.com/s/articleView?id=ind.comms_migrate_cache_records.htm&release=264.0.0&type=5)**  
    Run this job only when you need to synchronize cache records with an off-platform caching system, such as AWS.