---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bba51a6e093d50fff47344080d922eb7bcad8ca0634c4ea664db4a45871e60fc
title: Ingestion of Connected Assets Data into Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_dcv_ingest_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_ingest_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98f03b0357ecce3d2a7a5d3905f3c6bf59413120ae5e81f3cb583bdb2115ab02
description: To ingest asset data into Data Cloud, connect your external data sources to Data Cloud. For example, you can bring in data from your telematics providers to proactively asset performance and analyze asset operator performance. You can also bring in data from telematics provider systems, diagnostics systems, and systems that store sensor, machine, and production line operations data.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Ingestion of Connected Assets Data into Data Cloud

To ingest asset data into Data Cloud, connect your external data sources to Data Cloud. For example, you can bring in data from your telematics providers to proactively asset performance and analyze asset operator performance. You can also bring in data from telematics provider systems, diagnostics systems, and systems that store sensor, machine, and production line operations data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

Prebuilt connectors bring in external data into Data Cloud. The type of the connector depends on the data source. Review the Data Cloud documentation and complete the steps to set up and ingest data for transactions.

- [Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html)

- [Data Source Configuration in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5&language=en_US)

- [Connect and Ingest Data in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&type=5&language=en_US)

- [MuleSoft Anypoint Connector for Salesforce Data Cloud](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mulesoft.html)

After you connect your external data source to Data Cloud, create connections to map the Data Lake Objects (DLOs) and the Data Model Objects (DMOs). Before you map a data object to a data space, review [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US) to understand the requirements and DMO relationships.