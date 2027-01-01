---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a5347f7de77cbf6b6e09a7a548ad925ef7ef5dcaa7927c921fb8b99b0ba9cdb
title: Hybrid Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_hybridsearch_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c6b4145e72843cfdd60a35f95d800c6b14ec59cc01116fea67287aab1597c0
description: To provide relevant information to an LLM with gen AI applications and generate the correct response, requires both vector search and keyword search. Vector search understands semantic similarities and context, but lacks specific domain vocabulary. Keyword search excels at lexical similarity but not at semantic similarity. In Data 360, hybrid search combines the strengths of semantically aware vector search with the precision and speed of keyword search.
products:
  - Data 360
release: "264"
---
# Hybrid Search

To provide relevant information to an LLM with gen AI applications and generate the correct response, requires both vector search and keyword search. Vector search understands semantic similarities and context, but lacks specific domain vocabulary. Keyword search excels at lexical similarity but not at semantic similarity. In Data 360, hybrid search combines the strengths of semantically aware vector search with the precision and speed of keyword search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

For example, vector search understands that “How to log in to my account?” and “How can I sign on?” are similar queries. But vector search can fail to understand that a search on “LaserPrinter TX 400” and “LaserPrinter TX 440” are also similar because it doesn’t match numbers well or specific domain terms such as a LaserPrinter, which keyword search can.

Hybrid search indexes the information in the DMO or UDMO to retrieve relevant results. Before you create a hybrid search index, unstructured data stored in DMOs and UDMOs are chunked. Chunking breaks the DMOs and UDMOs into manageable, semantically meaningful units.

Next, data indexing generates vector embeddings for a vector search index and a keyword search index for the DMOs and UDMOs. You manage the search index creation, deletion, and hydration using the Data 360 search index UI interface and APIs.

With hybrid search, the vector search index is queried to retrieve information based on semantic similarity and the keyword search index is queried to retrieve information based on lexical similarity. Hybrid search then merges and ranks the results provided by both types of searches to generate the best response. You can also configure additional ranking factors, such as recency or popularity of records, to influence the search results returned.

After you create a search index in Data 360, you can perform searches on that data from apps such as Prompt Builder, AI agents, or Tableau.

![A graphical illustration shows the flow for creating a hybrid search index.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/hs-queryflow-v2.png)

- **[Create a Hybrid Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&release=264.0.0&type=5)**  
    Configure a hybrid search index for a data model object (DMO) or an unstructured data model object (UDMO) to provide relevant information to generative AI applications. Data 360 breaks up the referenced data into semantically related chunks and generates searchable vectors, and then generates a vector index and a keyword index.
- **[Run Hybrid Search Queries with Query API](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_query.htm&release=264.0.0&type=5)**  
    Use Query API to run hybrid searches in Data 360. Use these examples as starting points.
- **[Hybrid Search Query Expressions](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_query_expressions.htm&release=264.0.0&type=5)**  
    Enhance your hybrid search queries with pre-filtering fields and join expressions to access fields.
- **[Hybrid Search Fusion Ranking](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_fusion_ranking.htm&release=264.0.0&type=5)**  
    Ranking reorders the search results so that the most relevant results to a user query are at the top. Data 360 Hybrid search retrieves results from two indexes—keyword and vector— based on the similarity with the query and then merges (fuses) the results. The ranking model then reranks the merged results.
- **[Influence Hybrid Search Relevance Ranking](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_relevance_configuration.htm&release=264.0.0&type=5)**  
    Increase the accuracy of search index query results and improve the quality of RAG applications by sending relevance-specific parameters. Using SQL, you can send relevance configuration settings for supported fusion ranker models and improve the result relevance for your specific use case.
- **[Hybrid Search Autodrop Results](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop.htm&release=264.0.0&type=5)**  
    Dynamically filter out results that show a sharp decrease in relevance scores to increase the precision of search results for your prompts and RAG use cases. Data 360 hybrid search autodrop is a method by which you can filter out irrelevant search results that can mislead upstream applications like prompt builder using those results.
- **[Hybrid Search Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_best_practices.htm&release=264.0.0&type=5)**  
    Enhance your hybrid search retrieval and search relevance by chunking the correct fields, selecting pre-filter fields, and adding ranking factors.
- **[Hybrid Search Autodrop Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_best_practices.htm&release=264.0.0&type=5)**  
    Use these best practices to configure autodrop for Data 360hybrid search results.

#### See Also

- [_Salesforce Help_: Create Vector Search Index Configurations](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_vector_index.htm&release=264.0.0&type=5 "In Data 360, you can create searchable semantic vector embeddings from your unstructured and structured data. Vector search helps your generative AI, automation, and analytics applications understand semantic similarities and context between embeddings.")