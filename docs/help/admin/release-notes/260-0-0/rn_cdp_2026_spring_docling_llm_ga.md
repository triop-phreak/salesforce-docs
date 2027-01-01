---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4c0e78b4d3afb24c0251acf64b0121dbeb9708e5ce9e34b702da320dbe2c19d
title: Combine Docling Parsing with LLM-Based Image Processing for Accuracy and Cost-Efficiency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_docling_llm_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_docling_llm_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 848ca426464d23dda5ace53a62045cb7a771daa040205aa08da2a4bb12f8c51e
description: Enhance retrieval augmented generation (RAG) responses with information extracted from images, such as flowcharts or diagrams, by enabling LLM-based image processing. When you select the Docling parser, which brings together multiple open-source models to understand document layout and tables, optionally turn on LLM-based image processing for accurate responses with optimal costs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Combine Docling Parsing with LLM-Based Image Processing for Accuracy and Cost-Efficiency

Enhance retrieval augmented generation (RAG) responses with information extracted from images, such as flowcharts or diagrams, by enabling LLM-based image processing. When you select the Docling parser, which brings together multiple open-source models to understand document layout and tables, optionally turn on LLM-based image processing for accurate responses with optimal costs.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions. Now available in Government Cloud.

**When:** This feature is available starting in March 2026.

**How:** In Data 360, when you configure a search index, select the Docling Parser. Next, when you select chunking strategies, turn on image processing to process images by using an LLM.

**Why:** Consider an airline maintenance division that manages operational processes through structured RACI-style flowcharts within its governance manuals. These process maps define critical handoffs and validations across functions such as operators, service representatives, modules, planning, and operations. Each diagram includes directional arrows, decision nodes, and annotated swim lanes that reflect step-by-step responsibilities from irregularity detection to workplan reprioritization and resource redistribution.

Now, Docling parses the text, tables, and extracts the layout. The LLM interprets the flowchart as a structured process and recognizes nodes, connectors, arrows, and step order. Instead of a flat list of labels, the LLM reconstructs the sequential flow of actions across roles and departments. As a result, answers to questions from the field related to responsibilities or the sequence of steps are more accurate.

#### See Also

- [_Salesforce Help_: Docling Parser](https://help.salesforce.com/s/articleView?id=data.c360_a_docling_parser.htm&language=en_US)
- [_Salesforce Help_: Billing Considerations for Docling Parser](https://help.salesforce.com/s/articleView?id=data.c360_a_docling_parser_billing_considerations.htm&language=en_US)