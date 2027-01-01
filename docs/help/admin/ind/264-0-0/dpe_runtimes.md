---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015e13eaac2803d43d11b3420d67737c009384c4e23bdc1bdf1bdff49469805b
title: Data Processing Engine Runtimes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_runtimes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_runtimes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c469f2c1f563c5259d2968093a1369bb42c58b48b4ff13ccfc4ec43dcfc81458
description: Data Processing Engine definitions can run either on CRM Analytics (CRMA) or on Data Cloud. Each runtime offers unique capabilities and is suited for different data processing needs. Select a runtime for your definitions based on the complexity of transformations and data volumes.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Runtimes

Data Processing Engine definitions can run either on CRM Analytics (CRMA) or on Data Cloud. Each runtime offers unique capabilities and is suited for different data processing needs. Select a runtime for your definitions based on the complexity of transformations and data volumes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## CRM Analytics Runtime

The CRM Analytics runtime offers a comprehensive set of data transformation options that use the capabilities of the CRMA platform. It's ideal for complex data operations and transformations. Use the data from an analytics dataset or from objects, perform transformations, and store the results in an analytics dataset or an object. In CRMA runtime, perform complex operations such as evaluating formulas, forecasting data, and appending data from multiple data sources. Join multiple data sources, filter records, and aggregate data based on your specific needs.

## Data 360 Runtime

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

The Data 360 runtime efficiently handles large data volumes, managing data between Platform and Data 360. It's best for joining multiple sources, filtering records, evaluating formulas, grouping and aggregation, and storing results in Data 360. Definitions can use data lake objects (DLOs), data model objects (DMOs), calculated insights objects (CIOs), Salesforce objects, and CSV files as data sources. And write back to DLOs, DMOs, and Salesforce objects. Data 360 runtime is best suited for processing large data volumes.

Create and run definitions in home orgs and connected companion orgs. Tie definitions to data spaces to make sure that definitions only transform data that reside in the selected data space. By default, definitions always run on the default data space. On a home org, definitions can use data from the home org and the connected companion orgs as data sources. On companion orgs, definitions use data from the companion org as data source and write back results to the companion org.

Here are a few restrictions of the Data 360 runtime:

- The Forecast node isn't available in definitions.
- Definition can't run on Developer edition orgs that have a namespace prefix.

#### See Also

- [Configure Data Source Nodes in CRM Analytics (CRMA) Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_create_data_source_node_crma_runtime.htm&release=264.0.0&type=5 "After you add a data source node to your definition, select the data source and what you want to use from the data source in the definition. In the CRMA runtime, you can use Salesforce objects or Analytics datasets as your data sources.")
- [Configure Data Source Nodes in Data 360 Runtime](https://help.salesforce.com/s/articleView?id=ind.dpe_create_data_source_node_datacloud_runtime.htm&release=264.0.0&type=5 "After you add a data source node to your definition, select the data source and what you want to use from the data source in the definition. In the Data 360 runtime, use Salesforce objects, Data 360 objects, or CSV files as data sources.")