---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cc570417583f97e57a6d6897eeca63b22a4d4d1cbf0b96b45c7625992e732b8
title: Knowledge Similarity Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_similarity_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_similarity_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56999963e246b995dd327b8eaf4c03e7fc69e3e32bf31a16dd51e0d5482e7489
description: Review these considerations before you set up and use Knowledge Similarity.
products:
  - Service Cloud
release: "264"
---
# Knowledge Similarity Considerations

Review these considerations before you set up and use Knowledge Similarity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **A data library is required.** Ground Knowledge Similarity on an Agentforce Data Library in Data 360. Similar articles appear only when you set up a data library.
- **Enriched search index improves results.** For the most accurate matches, ground Knowledge Similarity on a data library that has an enriched search index.
- **Only indexed articles are compared.** Knowledge Similarity compares only articles that are indexed in the selected data library. For example, it doesn't return content that hasn't synced yet.
- **Similarity levels are relative.** The similarity level indicates how closely content matches. Use the similarity level as a guide, not an absolute threshold, and review matches before you act on them.