---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9fab4b88a7d25bc978470a86354e55fc2851cb34ecbb8c7e31d8f93e84b9de3
title: Manufacturing Cloud Mappings for Order Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_sales_order_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_sales_order_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f957d31e013bdd85a08d25055b189bb327c501b71f92e1e1472f7dfd26d0e0
description: These data mappings are for the Order Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about each product sold for a specific sales order. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Order Item

These data mappings are for the Order Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about each product sold for a specific sales order. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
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

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Available Quantity | Number | Available Quantity |
| Created Date | DateTime | Created Date |
| Description | Text | Line Description |
| List Price Amount | Number | List Price |
| Order Product Number | Text | Order Product Number |
| Pricebook Entry | Text | Price Book Entry ID |
| Product | Text | Product ID |
| Quantity Fulfilled | Number | Quantity |
| Requested End Date | DateTime | End Date |
| Requested Start Date | DateTime | Start Date |
| Sales Order | Text | Order ID |
| Sales Order Product | Text | Order Product ID |
| Total Price Amount | Number | Total Price |
| Last Modified Date | DateTime | Last Modified Date |