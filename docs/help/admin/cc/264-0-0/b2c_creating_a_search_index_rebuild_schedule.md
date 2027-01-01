---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ded956ceb8c108ac894e2b2d9f906a1007d26c60b1d49e76a3859d52c9dc0a
title: Create a Search Index Rebuild Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_search_index_rebuild_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_search_index_rebuild_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ac8ecb41da16eed88e8833068d3a4ed892689c0a26365fc633ad25e3fb35fe
description: Use an index schedule to rebuild an index automatically and regularly in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Search Index Rebuild Schedule

Use an index schedule to rebuild an index automatically and regularly in B2C Commerce.

Watch this video to see how to rebuild search indexes. The video includes information about creating a search index rebuild schedule.

If you can’t watch the video in full screen, open this link in a new tab: [Rebuild Search Indexes](https://play.vidyard.com/WeAGCMnGAWyTkEqgXJpdWh).

Scheduled indexing is available in Staging, Production, and Development instances. Cloud boxes and Sandboxes don't support scheduled processes, so scheduled indexing features are unavailable for these instance types. Salesforce recommends rebuilding the index on a Staging instance and then replicating the updated index from Staging to Production. To avoid performance issues, avoid scheduling index rebuilds or using incremental indexing on a Production instance. The search index rebuilds only when the system detects index changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note We recommend that you turn off scheduled indexing during data replication.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Search** | **Search Index Rebuild Schedule**.
2. On the Search Index Rebuild Schedule page, select the day of the week and time you want the indexing to start in the From field. Make sure that the time includes AM or PM.
    
    We recommend that you turn off scheduled rebuilding during data replication, because the rebuilding can affect the replication process.
3. Use the Every field to specify how often you want the rebuilding to occur.
    
    How often you rebuild depends on your setup and data. Key factors include whether you have incremental indexing enabled, how often your product data changes, and the types of changes you make.
4. Click **Apply** to save any configuration changes.
5. Click **Run Now** to run the search index update immediately.
    
    If you schedule a daily index rebuild, remember that only one rebuild per day is allowed. To rebuild more than once per day, use manual indexing. If you rebuild an index that other indexes depend on, all dependent indexes rebuild in the correct order.