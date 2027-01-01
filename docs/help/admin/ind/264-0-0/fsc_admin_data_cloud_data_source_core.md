---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dad72e38352439c5b64e6c2013d5c37ccadde7f8dc37350996e5f24f68a4fb4d
title: Connect an External Data Source to Salesforce Data 360 for Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_data_source_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_data_source_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9396a736b3ee8123c0136f57ed25f8e5eb3c38e5960b3498f11f47d9ed64848
description: To ingest transactional data into Data 360, connect your external data source to Data 360.
products:
  - Financial Services
release: "264"
---
# Connect an External Data Source to Salesforce Data 360 for Standard Objects

To ingest transactional data into Data 360, connect your external data source to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
            <p style="margin-bottom:0;">Available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Ingest client transaction data from your core banking system into Data 360. The data model supports raw transaction data from your core banking system, or enriched transaction data from partner MX Technologies.

Depending on the data source there are various prebuilt connectors to bring external data into Data 360. Review the Data 360 documentation and complete the steps to set up and ingest data for transactions.

- [Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html)
- [Data Source Configuration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&language=en_US)
- [Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&language=en_US)
- [MuleSoft Anypoint Connector for Salesforce Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mulesoft.html)

- **[Map the Financial Account Transaction Data Lake Objects to Data Model Objects for Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_map_transaction_core.htm&release=264.0.0&type=5)**  
    After you connect your external data source to Data 360, create connections to map the Financial Account Transaction Data Lake Object (DLOs) and the Financial Account Transaction data model object (DMOs).