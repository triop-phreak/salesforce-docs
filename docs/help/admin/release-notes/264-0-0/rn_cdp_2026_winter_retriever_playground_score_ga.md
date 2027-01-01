---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41e86b90755bc00189fed960861d130e421310b25ba709a0bf9b3901ecf9eab3
title: Measure Retrieval-Augmented Generation (RAG) Effectiveness with Advanced Retriever Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_retriever_playground_score_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_retriever_playground_score_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5089273d3a3d446b8693253871811012b5cb3e2dc96d4c2fe366ab72a6fce57
description: Objectively measure the performance of your RAG application in Data 360 with additional evaluation metrics in the Retriever Playground. When you test a retriever with a question and reference answer in advanced mode, the Retriever Playground generates a context precision score. The context precision score measures how well the retriever ranks relevant chunks higher than irrelevant ones for a test question based on a reference answer. A higher precision score indicates that the relevant chunks in the retrieved context are placed at the top of the ranking.
products:
  - Cross Cloud
release: "264"
---
# Measure Retrieval-Augmented Generation (RAG) Effectiveness with Advanced Retriever Metrics

Objectively measure the performance of your RAG application in Data 360 with additional evaluation metrics in the Retriever Playground. When you test a retriever with a question and reference answer in advanced mode, the Retriever Playground generates a context precision score. The context precision score measures how well the retriever ranks relevant chunks higher than irrelevant ones for a test question based on a reference answer. A higher precision score indicates that the relevant chunks in the retrieved context are placed at the top of the ranking.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a rolling basis starting in October 2026.

**How:** In the **Retrieve** tab, select a retriever to test, and then turn on Advanced Mode. Enter a test question and an expected answer, and then run the test. The metrics panel displays the context precision score and other retriever metrics, such as retrieval response time and retrieved chunks.

#### See Also

- [_Salesforce Help_: Retriever Metrics and Results](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test_metrics.htm&language=en_US)
- [_Salesforce Help_: Billing Considerations for Testing Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test_billing.htm&language=en_US)