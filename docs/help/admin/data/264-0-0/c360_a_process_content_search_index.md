---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36e74d68c0b2eb97cf22fb6bef80a1084f57d5ec78b0c71d6f48db4b355ba8e6
title: Data 360 Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_process_content_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_process_content_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fca00a483d82306c5e8413ff5e02c92045b2cd257e9e5e6ef08828b160e13ef
description: Data 360 uses a search index to manage structured and unstructured content in a search-optimized way. Create a search index configuration to chunk and vectorize your content. Chunking breaks the text into smaller units, reflecting passages of the original content, such as sentences or paragraphs. Vectorization converts chunks into numeric representations of the text that capture semantic similarities.
products:
  - Data 360
release: "264"
---
# Data 360 Search Index

Data 360 uses a search index to manage structured and unstructured content in a search-optimized way. Create a search index configuration to chunk and vectorize your content. Chunking breaks the text into smaller units, reflecting passages of the original content, such as sentences or paragraphs. Vectorization converts chunks into numeric representations of the text that capture semantic similarities.

In Data 360, you can create vector or hybrid search indexes depending on data and query needs.

Use vector search when your data source and search queries benefit more from semantically aware matches within a large dataset. For example, if you send a query such as “What is Acme famous for?”, the LLM retrieves chunks that have the highest vector search score that relates to the closest semantic match with the search query.

When your data source and search queries benefit from both semantically aware vector search and the precision of a keyword search, use hybrid search. For example, in the query “Does Acme motor XYZ123 use hydraulic pumps?” the addition of keyword search promotes higher-ranking positions for more relevant content, thus providing the results with better grounding.

Learn more about the Data Cloud search index.

- [Vector Search](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_vector_index.htm&type=5&language=en_US)
- [Hybrid Search](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index.htm&type=5&language=en_US)
- [Search Index Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&type=5&language=en_US)
- [Manage Search Indexes](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_manage.htm&type=5&language=en_US)