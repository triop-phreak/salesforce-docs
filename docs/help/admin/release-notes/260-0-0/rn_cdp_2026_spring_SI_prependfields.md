---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb61e14f49c4fb6ddc1638bbfdefec7001adf8191417dda69efc883a3c02a50
title: Add Context to Chunks with Prepend Fields from Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_SI_prependfields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_SI_prependfields.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f5e07a96379fc8870be232c521c8cb4a39118c5de0ae9d53d41370c32eaa3f6
description: You can now use prepend fields to add additional metadata that provides context for chunks generated from UDMOs. For example, if your search index configuration includes unstructured data from webcrawler or sitemap connectors, metadata fields such as Labels, Title, or URL can provide additional context to each generated chunk. Prepending these fields improves accuracy of RAG responses in Agentforce. Previously, prepend field chunking was available only for search indexes created from DMOs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Add Context to Chunks with Prepend Fields from Data Model Objects

You can now use prepend fields to add additional metadata that provides context for chunks generated from UDMOs. For example, if your search index configuration includes unstructured data from webcrawler or sitemap connectors, metadata fields such as Labels, Title, or URL can provide additional context to each generated chunk. Prepending these fields improves accuracy of RAG responses in Agentforce. Previously, prepend field chunking was available only for search indexes created from DMOs.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting in February 2026.

**How:** In the Search Index Advanced Setup for vector search or hybrid search, select fields to prepend to chunks.

#### See Also

- [_Salesforce Help_: Chunking Strategies](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_supported_chunking_strategies.htm&language=en_US)
- [_Salesforce Help_: Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&language=en_US)
- [_Salesforce Help_: Create a Hybrid Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&language=en_US)