---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c64e84db1c07d27e0b265b39a8b320644f466719c9488f14648a05a1ebe073e
title: Create an API Data Stream Using the Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_commcloud_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_commcloud_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ba6af327c8ac831494963a84dc47ee57a6f32ddac86279bced738ee92ec0d83
description: Create an API data steam to connect your Commerce Cloud site data to Marketing Cloud Intelligence Data Pipelines. You can bring in either product-level or order-level data. Product-level data includes revenue generated for each product (SKU) according to the date range. Order-level data is aggregated order revenue over time without the details of specific products.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an API Data Stream Using the Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce

Create an API data steam to connect your Commerce Cloud site data to Marketing Cloud Intelligence Data Pipelines. You can bring in either product-level or order-level data. Product-level data includes revenue generated for each product (SKU) according to the date range. Order-level data is aggregated order revenue over time without the details of specific products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37921e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37921e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37921e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

Before you can use the connector, set up B2C Commerce API access by generating an API client ID. See [Generate an API Client for Marketing Cloud Intelligence Data Pipelines](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/analytics/b2c_generate_datorama_api_client_id.html).

1. On the **Import** tab expand **Data Streams**.
2. Click **Add New**.
3. Select the **Salesforce Commerce Cloud B2C** connector.
4. In the **General** section, enter your Commerce Cloud credentials.
5. Select the site that you’re pulling data for. In the Initial data fetch section, select the dates you want to pull data for. The default is 30 days. You can process data up to 180 days prior, queried in 90-day intervals.
6. If you want to bring in order-level data, under **Extended Properties**, deselect **Bring only product (SKU) level data**. Select this option to bring in product-level data.
7. To change the mapping, on the bottom of the **Create New Stream** page, select **Map to Model**. To learn more about mapping, see [Mapping Your Source Data in Marketing Cloud Intelligence Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping.htm&type=5&language=en_US).
8. To define advanced settings for the data stream, on the bottom of the **Create New Stream** page, select **Advanced Settings**. To learn more about defining advanced settings, see [Advanced Settings in Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams.htm&type=5&language=en_US).
9. Click **Create**.
10. Quality check your data:
    1. Create a report in Commerce Cloud for the date range, and then process the relevant data stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
    2. For order-level data, compare the number of orders and revenue generated.
    3. For product level data, compare the total number of units and revenue.
    4. In Marketing Cloud Intelligence Data Pipelines, create a report, or pivot table containing the same dimensions and measurements for the same report and date range.
    5. Compare the measurement totals and make sure that they align.