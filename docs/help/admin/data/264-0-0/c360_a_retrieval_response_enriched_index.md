---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99f76d8602fa254138315d003a01f854e479072b81cbd9a88c4687c31dd255ad
title: Retrieval Response with Enriched Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_retrieval_response_enriched_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_retrieval_response_enriched_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8839e00a90e25558476ab781cd5a0be89451977fab3743e1bac17c4a689737c
description: Enriched indexing enhances retrieval response by matching a question to a passage with the best possible answer in your knowledge base. While Data 360 hybrid search combines the strengths of sematically aware vector search with the precision and speed of keyword search, enriched indexing closes the gap further by finding the chunks closest to the users' question.
products:
  - Data 360
release: "264"
---
# Retrieval Response with Enriched Search Index

Enriched indexing enhances retrieval response by matching a question to a passage with the best possible answer in your knowledge base. While Data 360 hybrid search combines the strengths of sematically aware vector search with the precision and speed of keyword search, enriched indexing closes the gap further by finding the chunks closest to the users' question.

## Enriched Indexing and Retrieval Augmented Generation (RAG)

Enriched indexing closes the gap in two ways. First, it generates questions based on the original plain chunk – a question chunk–so vector search finds a near-perfect alternate question for the user question. Second, it extracts a rich metadata chunk for each original plain chunk — a title, summary, keywords, named entities, and topic categories. Because Data 360 embeds the metadata chunk as a vector, it improves both vector and keyword search scores. The distilled, concept-rich text gives vector search a better semantic match, and the explicit keywords help keyword matching. Both the derived chunks point back to the original plain chunk as the source at time of retrieval.

If a search retrieves a plain chunk more than once, the retrieval process retains only one instance of the plain chunk. This duplication occurs when multiple enriched chunks point back to the same plain chunk as the source chunk.

![A graphical illustration that shows the retrieval process for an enriched index.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/ER_Retrieval_Response.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Let's consider a user query: “How do I reset my password?”

**The Response**: Your knowledge base includes an article with the right response. The article has a section written as a procedure, “Navigate to the recovery page and enter your email address.”

**The Gap**: The passage written as a procedure has a different meaning than the question. Data 360 ingests and indexes the knowledge article. During the retrieval process, this chunk can score much lower than expected because of this gap. As a result, the retrieval sometimes excludes this passage.

When you turn on enriched indexing using Large Language Models (LLMs), Data 360 creates a metadata chunk and a question chunk for the original plain chunk that includes this procedure content.

The metadata chunk includes rich metadata about the plain chunk, such as:

**Title:** _"Password recovery"_

**Summary:** _"Steps to reset login credentials via the recovery page."_

**Keywords:** _recovery, credentials, reset link, email_

**Entities:** _recovery page, registered email (named things in the passage)_

**Topics:** _account management, authentication_

The Questions chunk includes natural language questions that the plain chunk answers such as:

“How do I reset my password?"

"What do I do if I forget my login?"

"How long is a password reset link valid?"

"Where do I go to recover account access?"

All three chunks are part of the same index. So, when you search for a response any chunk type can match. In this example, the original query matches the question chunk. Data 360 search index returns the original plain chunk, the actual document text and not the derived enriched chunks. The original plain chunk that contains the right answers scores higher than other matches.