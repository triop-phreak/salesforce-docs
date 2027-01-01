---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80110dc0a34468759453d7eb2fcc8a3e4e4b4b9210e0325559aa075eb24658ed
title: Integrate Data Processing Engine with Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_integrate_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_integrate_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f16c49b12974ee14d1a75ffde41859b6a43332ab246720b9c386f4e83a6a91ec
description: Integrate the Data Processing Engine (DPE) definitions with Context Service to read data from context definitions, transform it, and write it back to a specified JSON structure for downstream processes.
products:
  - Cross Cloud
release: "264"
---
# Integrate Data Processing Engine with Context Service

Integrate the Data Processing Engine (DPE) definitions with Context Service to read data from context definitions, transform it, and write it back to a specified JSON structure for downstream processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## What is a Context Definition?

Context Definitions contain a complete set of information required to execute a particular process. Using context definitions, you can efficiently access data through every step of your app’s processes.

To see the standard definitions available in your org, in Setup, find and select Context Definitions.

You can extend, clone, or edit context definitions and simplify the sharing of business application data with other features in Context Service. See [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).

## Business Use Case: Transform Data for Document Generation

Context Service uses the Data Processing Engine (DPE) to facilitate advanced data transformations for [Document Generation](https://help.salesforce.com/s/articleView?id=ind.fsc_document_generation_overview.htm&language=en_US&type=5) (DocGen) within Salesforce Revenue Cloud. DocGen streamlines the creation of contracts, proposals, and invoices by using templates. While context definition and mapping manage the basic JSON data structure, DPE carries out complex, scalable transformations tailored to your business needs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example Use DPE to transform product bundle and quote line hierarchies, group data by price range or product selling model, and apply formulas to derive calculated values.

- **[Configure Context Definitions as Data Sources](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_ctx_datasources.htm&release=264.0.0&type=5)**  
    Read data from a context definition into Data Processing Engine definitions to transform and pass it for downstream processing.
- **[Configure Writeback Nodes as JSON](https://help.salesforce.com/s/articleView?id=ind.dpe_configure_ctx_json_writeback.htm&release=264.0.0&type=5)**  
    Configure a JSON output to send transformed context data to downstream processes in the required format and hierarchy.