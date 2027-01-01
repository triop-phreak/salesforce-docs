---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c859e3fd9f7358caef8759c5ef69e732c217243c914e8b7688026af6617deaa
title: Use Search in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_search.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5887e8ac89a677eed8d7aa264d3283a4e90e568f49d3286fc9e91218e250f237
description: Ground search on unstructured and structured data in Data 360 to use generative AI, improve analytics, and use automation tools.
products:
  - Cross Cloud
release: "262"
---
# Use Search in Data 360

Ground search on unstructured and structured data in Data 360 to use generative AI, improve analytics, and use automation tools.

- **[Rebuild Search Indexes Without Downtime](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_search_index_rebuild.htm&release=262.0.0&type=5)**  
    Rebuild search indexes in Data 360 without service interruptions. When you initiate an index rebuild, Data 360 creates a version of the search index in the background while users continue to query the current search index. After the rebuild is complete, the system automatically switches to the new index with no downtime. Your users experience consistent, accurate search results throughout the process.
- **[Preview and Validate Citations in Retriever Playground](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_retriever_playground_citations.htm&release=262.0.0&type=5)**  
    Test retriever citations in the Data 360 retriever playground to ensure accurate retrieval augmented generation (RAG) responses. Configure standard and custom citations for retrievers, select test data, and verify that citation links for retrieved chunks come from expected sources. Debug misconfigured citation setup or broken links in the playground before deploying retrievers in AI systems.
- **[Create, Manage, and Test Retrievers in Data Cloud One Configurations](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_Retrievers_CRUD_DC1.htm&release=262.0.0&type=5)**  
    Use Data 360 AI Models to build and evaluate retrievers in Data Cloud One companion orgs. You can also view and use retrievers created in Data Cloud One home orgs. Previously, the AI Models option wasn’t available in Data Cloud One companion orgs.
- **[Use Search Indexes and Intelligent Context with Platform Encryption](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_search_platform_encyption.htm&release=262.0.0&type=5)**  
    Create search indexes and intelligent context when Data 360 platform encryption is turned on. Previously, you couldn't use these features if platform encryption was turned on.
- **[Fine-Tune, Test, and Optimize an Ensemble Retriever](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ensemble_retriever_test.htm&release=262.0.0&type=5)**  
    Customize, test, and validate ensemble retriever responses in the Data 360 Retriever Playground. Avoid irrelevant output, eroded user trust, and increased costs by verifying response accuracy directly in the playground without calling an LLM or manually testing in local environments.