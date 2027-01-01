---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e8af047a98626fe97f927659c1e904f12825a8c9ecaa065d7677dc562d2e98b
title: Ingestion of External Energy and Utilities Data Into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_datacloud_ingest_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_ingest_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4322cf07c6f86721468d0bff8e1ebd8cccfe61b219fa7c1aca6f188bd11d73c
description: To ingest external Energy and Utilities data into Data 360, connect your external data sources to Data 360. You can also bring in data from external billing systems.
products:
  - Energy and Utilities
release: "264"
---
# Ingestion of External Energy and Utilities Data Into Data 360

To ingest external Energy and Utilities data into Data 360, connect your external data sources to Data 360. You can also bring in data from external billing systems.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Various prebuilt connectors bring in external data into Data 360. The type of the connector depends on the data source. Review the Data 360 documentation and complete the steps to set up and ingest data for transactions.

- [Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html)

- [Data Source Configuration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5&language=en_US)

- [Connect and Ingest Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&type=5&language=en_US)

- [MuleSoft Anypoint Connector for Salesforce Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mulesoft.html)

After you connect your external data source to Data 360, create connections to map the Data Model Objects (DMOs). Before you map a data object to a data space, review [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US) to understand the requirements and DMO relationships.