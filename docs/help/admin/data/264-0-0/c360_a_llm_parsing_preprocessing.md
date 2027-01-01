---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77d5dd769e5c02e9d09633966de68dcaf58575bc41a48bb457900bee0569bff8
title: LLM-based Parsing and Preprocessing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_llm_parsing_preprocessing.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_llm_parsing_preprocessing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 474ff4c45bacea67294638d6828759889a463c254207be15998e1d7dc281dfdc
description: Use LLM-based parsing and preprocessing to extract and prepare text, metadata, tables, and images from unstructured documents for chunking.
products:
  - Data 360
release: "264"
---
# LLM-based Parsing and Preprocessing

Use LLM-based parsing and preprocessing to extract and prepare text, metadata, tables, and images from unstructured documents for chunking.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Using LLMs to parse and preprocess content impacts credit consumption. This is billed against the Intelligent Processing usage type. For more information, see [Billing Considerations for Unstructured Data](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&language=en_US&type=5).

LLM-based parsing converts text and metadata from unstructured document formats into structured or semi-structured representations. For example, parsing identifies document structures (headings, paragraphs, or tables), removes irrelevant content (headers, footers, or HTML tags), and further prepares the text for pre-processing and chunking.

LLM-based visual data preprocessing prepares multimodal elements, such as images and tables for chunking. For example, preprocessing extracts context from images and extracts data from tables while maintaining the context and relationships within the table data.

You cannot select both LLM-based parsing and LLM-based Visual Data Preprocessing options for a search index. Use LLM-based parsing for documents that contain rich visual content—such as images, charts, and tables —throughout the documents. In such cases, processing the entire document holistically provides better context and understanding.

Alternatively, use LLM-based visual data preprocessing when you want to specifically process structured and visual elements like tables, charts, and images, rather than the full content of a document.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Parsing and preprocessing options are only available for unstructured data model objects (UDMOs) including file attachment UDMOs. Supported file types include PDF, HTML, DOCx, XLSX, and PPTX.