---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c3117340bb85650f6fd0f92ea02d983054cf8ef06494b56399b8e04f812a3d
title: Process Complex Tables with Docling Parser and LLM-based Image Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_complex_tables_Docling.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_complex_tables_Docling.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcfd831bf11458d4ea9b7be7add9838e2fe8e20555bd88d16b23d150b2bee6b8
description: Enhance retrieval augmented generation (RAG) responses with information extracted from complex table layouts, such as tables with merged cells, nested headers, or multi-page table splits. When you select the Docling parser with LLM-based image processing for documents with complex tables, Data 360 chunks the information optimally. This process preserves the context throughout and reduces hallucinations.
products:
  - Cross Cloud
release: "262"
---
# Process Complex Tables with Docling Parser and LLM-based Image Processing

Enhance retrieval augmented generation (RAG) responses with information extracted from complex table layouts, such as tables with merged cells, nested headers, or multi-page table splits. When you select the Docling parser with LLM-based image processing for documents with complex tables, Data 360 chunks the information optimally. This process preserves the context throughout and reduces hallucinations.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting July 2026. Not available in Government Cloud.

**How:** In Data 360, when you configure a search index, select the Docling Parser. Then, turn on image processing in your chunking strategies to process complex tables by using an LLM.

#### See Also

- [_Salesforce Help_: Docling Parser](https://help.salesforce.com/s/articleView?id=data.c360_a_docling_parser.htm&type=5&language=en_US)