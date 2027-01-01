---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeda47e3d1ac2b12a1ea13ee59d5c56952cb1c6b14e61b5ab7cff573cd88ef75
title: Use LLM-Based Parsing and Preprocessing on DMOs with File Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_file_attachment_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_file_attachment_dmos.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0258ba6f2221df12c99e11a6c660bea86c5337540c9e407aa8fdb0e66ea04845
description: Process Data 360 data model objects (DMOs) that include a file attachment by selecting LLM-based parsing and preprocessing options. You can also view the process history metrics for these search indexes. Previously, LLM-based parsing and preprocessing options and process history metrics weren’t available for search indexes built with file attachment unstructured data model objects (UDMOs).
products:
  - Cross Cloud
release: "262"
---
# Use LLM-Based Parsing and Preprocessing on DMOs with File Attachments

Process Data 360 data model objects (DMOs) that include a file attachment by selecting LLM-based parsing and preprocessing options. You can also view the process history metrics for these search indexes. Previously, LLM-based parsing and preprocessing options and process history metrics weren’t available for search indexes built with file attachment unstructured data model objects (UDMOs).

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting July 2026.

**Why:** LLM parsing and preprocessing options process files more effectively and retrieve all available content that AI agents need. These options also provide you with fine-grained control over the data extraction process. Process history metrics provide detailed insights into the search index pipeline.

**How:** Set up file attachment ingestion in Data 360 by deploying content data streams. Then create a search index on any DMO and select **Include File Attachments** to process related file attachments.

#### See Also

- [_Salesforce Help_: LLM-based Parsing and Preprocessing](https://help.salesforce.com/s/articleView?id=data.c360_a_llm_parsing_preprocessing.htm&type=5&language=en_US)
- [_Salesforce Help_: Ingest File Attachments from All Salesforce Objects to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect_content_document.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Hybrid Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5&language=en_US)
- [_Salesforce Help_: Rebuild a Search Index Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&type=5&language=en_US)