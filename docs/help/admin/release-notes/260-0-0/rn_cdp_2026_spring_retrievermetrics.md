---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90eb886d04b007cd3dc438d4e6d84f5a906070e8489c10545f6c019ad0d506e3
title: Measure Retrieval Augmented Generation (RAG) Performance with Retriever Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_retrievermetrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_retrievermetrics.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ecc83095b2c7de2d7cad9dcd9c30a77534f908c0761b0edbab0d46adb8bf06
description: Use evaluation metrics in the Einstein Studio Retriever Playground to objectively measure the performance of your RAG application. When you test a retriever in advanced mode, the playground generates a context recall score based on a reference answer.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Measure Retrieval Augmented Generation (RAG) Performance with Retriever Metrics

Use evaluation metrics in the Einstein Studio Retriever Playground to objectively measure the performance of your RAG application. When you test a retriever in advanced mode, the playground generates a context recall score based on a reference answer.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions. Available in Government Cloud.

**When:** This feature is available starting in April 2026.

**Why:** The context recall score measures how many relevant documents or chunks of information the retriever successfully fetches based on a reference answer. A higher recall score means that the retriever missed fewer relevant documents. Testing retrievers in the advanced mode consumes flex credits.

**How:** To test a retriever, select the advanced mode in the retriever playground. The configuration panel shows the search index and retriever details. Enter a test question and an expected answer. After you run the test, the metrics panel displays the context recall score along with other retriever metrics, such as retrieval response time and retrieved chunks.

**Retriever Playground Test Panel**

![The configuration and test panel in the retriever playground.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_RAG-test-retriever.png)

**Retriever Playground Metrics Panel**

![The test playground's metrics panel in the retriever playground.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_RAG-retriever-metrics.png)

#### See Also

- [_Salesforce Help_: Customize, Test, and Validate Retrievers with Retriever Playground](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test.htm&language=en_US)
- [_Salesforce Help_: Retriever Metrics and Results](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test_metrics.htm&language=en_US)
- [_Salesforce Help_: Billing Considerations for Testing Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test_billing.htm&language=en_US)