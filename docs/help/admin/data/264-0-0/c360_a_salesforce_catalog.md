---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05e205445738f04d35ad07284c07008e24291e839d394ec536dcae427c419503
title: Salesforce Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_salesforce_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06c7900b1e7fa7f11ceee911f0bcd9bf4e4b21b6358d17e809be5cd1e4bf3059
description: The Salesforce Catalog is a unified registry that discovers, indexes, and connects metadata across Salesforce and its ecosystem. This semantically rich foundation powers intelligent automation, agents, and high accuracy natural language queries at scale.
products:
  - Data 360
release: "264"
---
# Salesforce Catalog

The Salesforce Catalog is a unified registry that discovers, indexes, and connects metadata across Salesforce and its ecosystem. This semantically rich foundation powers intelligent automation, agents, and high accuracy natural language queries at scale.

Fragmented data leaves AI agents with low context. The catalog grounds AI in your unique business semantics, reducing hallucinations, and turning cryptic technical fields into actionable intelligence for high accuracy, production-grade autonomous AI.

Data 360 powers the Salesforce Catalog. Built natively for real-time AI systems, Data 360 ingests, transforms, maps, and indexes metadata for natural language queries.

![A graphical illustration shows the flow of metadata from Salesforce orgs to Data 360, and AI interfaces and apps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Data360_MetadataE2E_Flow.png)

As part of the Salesforce Headless Toolkit initiative, the platform makes capabilities accessible through APIs, Model Context Protocol (MCP), or CLIs without a browser. Developers, admins, and agents use the catalog to access full org context, metadata, permissions, and business logic in one place.

By using the Salesforce hosted Metadata Grounding MCP server with AI agents, you can autonomously query, access, and interpret metadata in AI environments such as Agentforce Vibes. For more information on Metadata Grounding MCP Server, see [Metadata Grounding MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html).

- **[Metadata Extraction and Refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_metadata_ext_rfsh.htm&release=264.0.0&type=5)**  
    The metadata extraction framework extracts standard and custom metadata from a Salesforce org. Data 360 stores the metadata in a metadata data lake object (mDLO). A metadata extraction pipeline monitors the metadata's lifecycle, extraction, and ingestion into the catalog. The extraction pipeline handles bulk (Day 0), incremental metadata ingestion, and refresh between the Salesforce org and Data 360.
- **[Metadata Grounding Capabilities](https://help.salesforce.com/s/articleView?id=data.c360_a_metadata_grounding_capabilities.htm&release=264.0.0&type=5)**  
    With metadata grounding, you discover, understand, and reuse metadata through natural language interactions. Metadata grounding capabilities accelerate development and customization by making your Salesforce ecosystem accessible and actionable.
- **[Turn On Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&release=264.0.0&type=5)**  
    Make your org's metadata available to AI agents with natural language queries by enabling Salesforce Catalog.
- **[Salesforce Catalog Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_catalog_considerations.htm&release=264.0.0&type=5)**  
    Note these considerations when you work with the Salesforce Catalog.
- **[Troubleshoot Salesforce Catalog Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_troubleshooting.htm&release=264.0.0&type=5)**  
    Diagnose and fix the most common issues when setting up Salesforce Catalog.
- **[Billing Considerations for Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog_billing_considerations.htm&release=264.0.0&type=5)**  
    When you use Salesforce Catalog, you process unstructured data and search index configurations in Data 360. Use of Salesforce Catalog with Data 360 impacts the consumption of credits in these usage types.

#### See Also

- [_Salesforce Help_: Turn On Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&language=en_US)
- [_Salesforce Help_: Billing Considerations for Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog_billing_considerations.htm&language=en_US)
- [_Salesforce Developer_: Catalog Metadata](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Catalog-Metadata)