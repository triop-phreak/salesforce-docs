---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80792a3f1c3814ef919f3a1d52a6995c78dabc52c1b00fb49f7b9c4ddcb14046
title: Rebuild Search Indexes Without Downtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_search_index_rebuild.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_search_index_rebuild.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cad84565c9af9fe2502cc5adc8c724be5db7a33f707f9455c9f2b71b6019856f
description: Rebuild search indexes in Data 360 without service interruptions. When you initiate an index rebuild, Data 360 creates a version of the search index in the background while users continue to query the current search index. After the rebuild is complete, the system automatically switches to the new index with no downtime. Your users experience consistent, accurate search results throughout the process.
products:
  - Cross Cloud
release: "262"
---
# Rebuild Search Indexes Without Downtime

Rebuild search indexes in Data 360 without service interruptions. When you initiate an index rebuild, Data 360 creates a version of the search index in the background while users continue to query the current search index. After the rebuild is complete, the system automatically switches to the new index with no downtime. Your users experience consistent, accurate search results throughout the process.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in June 2026.

**How:** Trigger a full rebuild of the index from the search index list page or the object record view.

#### See Also

- [_Salesforce Help_: Rebuild a Search Index Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&language=en_US)