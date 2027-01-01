---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d38a776090ec3434abeba39135ab8c87b5679ec81bb3120dafee9df0b6268b1
title: Vector Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_vector_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_vector_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8280ce0f8f8166a7483d6ecb26d67e4e1f6de9b1201f68a2465fdf0e4046258
description: In Data 360, you can create searchable semantic vector embeddings from your unstructured and structured data. Vector search helps your generative AI, automation, and analytics applications understand semantic similarities and context between embeddings.
products:
  - Data 360
release: "264"
---
# Vector Search

In Data 360, you can create searchable semantic vector embeddings from your unstructured and structured data. Vector search helps your generative AI, automation, and analytics applications understand semantic similarities and context between embeddings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Vectorization is the process of embedding your unstructured data into numerical representations of data that machines can read. Vector embeddings are used to measure the semantic closeness of different pieces of text to create accurate and relevant results in your RAG and agent queries.

Data 360 indexes this data. When you create a vector search index using the Data 360 search index UI or Connect API, you first chunk the unstructured data stored in DMOs and UDMOs. Chunking breaks the data into manageable, semantically meaningful units. Next Data Cloud generates vector embeddings from those chunks. Chunks are stored in chunk data model objects (CDMOs) and vector embeddings are stored in index daa model objects (IDMOs).

After the vector embeddings are added to the search index, you can perform vector searches on that data from apps such as Prompt Builder, AI agents, or Tableau.

![A graphical illustrations shows the flow for creating and using a vector index.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_vector_index_flow_v2.png)

- **[Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&release=264.0.0&type=5)**  
    When you create a vector search index configuration for a data model object, Data 360 breaks up the referenced data into semantically related chunks and generates searchable vectors. Your RAG and agent workflows use these vectors to find and return semantically similar items when they run queries. To get more granular control over your search index configuration, use the advanced setup, which guides you through each step of the process.
- **[Run Vector Searches Using Query API](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_query.htm&release=264.0.0&type=5)**  
    Use the Query API to run vector searches in Data 360. Use these examples as starting points.
- **[Retrieving Content with Vector Search](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_retrieve_content.htm&release=264.0.0&type=5)**  
    With vector search and AI agent queries, you can capture queries, search across structured and unstructured data sources, and receive summarized responses that improve efficiency and accuracy.
- **[Enhancing Data Analysis with Vector Search in Tableau](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_vector_search_analytics.htm&release=264.0.0&type=5)**  
    Find and analyze data based on meanings, not just keywords, by using vector search in a Tableau query. Vector search broadens the scope of data exploration as well as enhances the accuracy and relevance of the insights by identifying semantic similarities rather than relying solely on exact keyword matches.

#### See Also

- [_Salesforce Help_: Search Index Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&release=264.0.0&type=5 "Data 360 search supports many different file formats with unstructured data, embedding models, and pre-filter operations on search results.")