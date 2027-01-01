---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c938e7285606bdb8b5403a6ec7373bac7631db32ad1c5e259ba6a914e3153215
title: Process Unstructured Data with Your Preferred LLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_unstructured_multiple_LLM_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_unstructured_multiple_LLM_support.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c763a9ab380ec60788327282d77523ae365a84361ee8bb01c2c265813d2b251
description: Parse and preprocess unstructured data using any supported large language model (LLM). Previously, you could use only GPT-4o for LLM-based Parsing and LLM-based Visual preprocessing. Now, you can override the default GPT-4o selection to use the LLM that best fits your business needs and your content.
products:
  - Cross Cloud
release: "262"
---
# Process Unstructured Data with Your Preferred LLM

Parse and preprocess unstructured data using any supported large language model (LLM). Previously, you could use only GPT-4o for LLM-based Parsing and LLM-based Visual preprocessing. Now, you can override the default GPT-4o selection to use the LLM that best fits your business needs and your content.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting July 2026.

**How:** This enhancement applies to both Intelligent Context and search index configurations. While GPT-4o remains the default option, you can select a different LLM. Select carefully, because you can't modify the LLM after you publish an Intelligent Context configuration or save a search index. To verify your selection, view the selected LLM on the Search Index details page.

Only LLMs approved for use by your admin are available for selection. If your admin turns off a model that is currently in use, previously processed content remains accessible. However, the search index fails to process any further content.

#### See Also

- [_Salesforce Help_: Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Hybrid Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&type=5&language=en_US)