---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d1c4dc33c6d64eb5cac7d72f83a352f8578c02242bd190d35213cc655b5292
title: Chunk Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_grounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_grounding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b8c785846f2a3186e6b04d0f1a9eaf526546fedd89c0d71e28b1adf74a0417
description: To add your data to Data 360’s search index, you must first chunk it. Chunking break your data into meaningful chunks, and Data 360 turns those chunks into machine-readable vector embeddings.
products:
  - Data 360
release: "264"
---
# Chunk Data

To add your data to Data 360’s search index, you must first chunk it. Chunking break your data into meaningful chunks, and Data 360 turns those chunks into machine-readable vector embeddings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a></td></tr></tbody></table>

- **[Chunking Strategies](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_supported_chunking_strategies.htm&release=264.0.0&type=5)**  
    Data 360 supports several chunking strategies and automatically selects one based on the content type. When selecting a strategy, consider which fields provide relevant context, how to divide that content, and how your generative AI, automation, or analytics application will use the retrieved results.
- **[How the Max Token Setting Affects Chunking](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_max_token_setting.htm&release=264.0.0&type=5)**  
    When you set the chunking strategy in a search index configuration, you set the max token limit to control how much text is included in a chunk. In Data 360, the max token limit is set to 512 by default.
- **[Chunk and Index Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_chunk_index_dmo.htm&release=264.0.0&type=5)**  
    When you create a search index configuration, Data 360 creates two additional data model objects: a chunk data model object and an index data model object. These objects store the corresponding data and generated embeddings in Data 360.
- **[Enriched Indexing of Content Chunks](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_enriched_index.htm&release=264.0.0&type=5)**  
    When you create a vector or hybrid search index from unstructured data in Data 360, you can enrich the generated content chunks by extracting metadata from the content. Extracted metadata includes keywords, entities, topic overviews, questions answered by the content, and content summaries.
- **[Citations for Content Chunks](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_chunk_citations.htm&release=264.0.0&type=5)**  
    Verify the accuracy of AI responses grounded in your unstructured data with inline citations for content chunks. When you create a search index in Data Cloud, the index creates citations for each chunk.