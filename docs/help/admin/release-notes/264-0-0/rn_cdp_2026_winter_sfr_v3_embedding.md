---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9540f84f71b51833f8df488812399941019d88256d6581c9c9f502249087e7eb
title: Capture More Context with the Salesforce V3 Embedding Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_sfr_v3_embedding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_sfr_v3_embedding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a768566dfc9d43c01fd4b4d243452e2b9316a379d8e86686a53ccaf9c1d62e97
description: Build search indexes with Salesforce V3 Embedding Small, a multilingual embedding model that reads up to 8,192 tokens per chunk, 16 times more than E5 models. Larger chunks retain more context in long-form content, such as product manuals and contracts, so your agents process complete passages and return more complete answers. The model also matches content and questions in different languages by meaning in one search index.
products:
  - Cross Cloud
release: "264"
---
# Capture More Context with the Salesforce V3 Embedding Model

Build search indexes with Salesforce V3 Embedding Small, a multilingual embedding model that reads up to 8,192 tokens per chunk, 16 times more than E5 models. Larger chunks retain more context in long-form content, such as product manuals and contracts, so your agents process complete passages and return more complete answers. The model also matches content and questions in different languages by meaning in one search index.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions. Salesforce V3 is available in all commercial regions and in Government Cloud.

**When:** This functionality is available starting in December 2026.

**How:** When you create a search index, on the **Vectorization** step, select **Salesforce V3 Embedding Small** from the embedding model list. Existing search indexes don't support this model.

#### See Also

- [_Salesforce Help_: SFR-v3 Embedding Model Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v3_small.htm&language=en_US)