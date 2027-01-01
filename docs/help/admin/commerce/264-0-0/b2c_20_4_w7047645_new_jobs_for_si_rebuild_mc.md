---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0f68d150922f8e8dc96e36e9035c933faf7bb549701a00476cb719ac7beeb0
title: New Jobs for Search Index Rebuild
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_4_w7047645_new_jobs_for_si_rebuild_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_4_w7047645_new_jobs_for_si_rebuild_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b3dca09bd6c873098c358748ebe1af52a55514ffe99184ab268ece4a6f28f3
description: New jobs trigger the rebuild of search indexes. As a developer, you can now trigger a search index rebuild via OCAPI to easily set up and test new instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Jobs for Search Index Rebuild

New jobs trigger the rebuild of search indexes. As a developer, you can now trigger a search index rebuild via OCAPI to easily set up and test new instances.

How:

You can trigger Incremental or full index rebuilds by calling the following jobs:

- sfdc-search-index-product-incremental-update
- sfdc-search-index-product-full-update
- sfdc-search-index-content-incremental-update
- sfdc-search-index-content-full-update
- sfdc-search-index-active-data-incremental-update
- sfdc-search-index-active-data-full-update