---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5197d18d06afc9ad65c2def95ed02937e2109f2835c9ffa8ba4d91fbeb009b6
title: Hybrid Search Autodrop Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_hybridsearch_autodrop.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a07604947e73fcf9f7f485266db2ac795453e499d10217e4af856bf5ff5e8205
description: Dynamically filter out results that show a sharp decrease in relevance scores to increase the precision of search results for your prompts and RAG use cases. Data 360 hybrid search autodrop is a method by which you can filter out irrelevant search results that can mislead upstream applications like prompt builder using those results.
products:
  - Data 360
release: "264"
---
# Hybrid Search Autodrop Results

Dynamically filter out results that show a sharp decrease in relevance scores to increase the precision of search results for your prompts and RAG use cases. Data 360 hybrid search autodrop is a method by which you can filter out irrelevant search results that can mislead upstream applications like prompt builder using those results.

When you initiate a search query, the [hybrid search fusion ranking](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_fusion_ranking.htm&type=5&language=en_US) model derives an optimal ranking score for each search result it retrieves. The hybrid search autodrop option allows you to drop the results from one or more score cutoff points where the scores drop significantly. You can consider results beyond this cutoff point as less relevant to the query.

![A graph plots hybrid search result scores for a query, and includes a cutoff point where the score drops significantly.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/HS-autodrop.png)

Autodrop is available only with hybrid search. Since hybrid search combines both vector search and keyword search, you can use query API to configure autodrop for the results of each search type in hybrid search, including vector search results, keyword search results, and the fused hybrid search results. Hybrid search analyzes the search result scores and filters irrelevant results. Hybrid search autodrop is disabled by default. Enable autodrop using Data cloud Query API.

- **[Hybrid Search Query Expressions for Autodrop](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_query.htm&release=264.0.0&type=5)**  
    Use Data 360 Query API to configure autodrop for hybrid search results.

#### See Also

- [_Salesforce Help_: Hybrid Search Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_best_practices.htm&release=264.0.0&type=5 "Use these best practices to configure autodrop for Data 360hybrid search results.")