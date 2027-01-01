---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05dece9a89642b275b31666cead771d4dfdaab702e699d0d494e5bb3fd40789
title: Automotive Cloud Mappings for Order Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_sales_order_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_sales_order_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b05af94ccebcccf2bc4d3e16039a03b1b10855d134a16e28467929e92cfd85af
description: Use the data mappings for the Order Item data source object to store information about each vehicle or part sold for a specific sales order. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Order Item

Use the data mappings for the Order Item data source object to store information about each vehicle or part sold for a specific sales order. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Available Quantity | Number | Available Quantity |
| Created Date | DateTime | Created Date |
| Description | Text | Line Description |
| Last Modified Date | DateTime | Last Modified Date |
| List Price Amount | Number | List Price |
| Ordered Quantity | Number | Quantity |
| Order Product Number | Text | Order Product Number |
| Pricebook Entry | Number | Price Book Entry ID |
| Product | Text | Product ID |
| Requested End Date | DateTime | End Date |
| Requested Start Date | DateTime | Start Date |
| Sales Order | Text | Order ID |
| Sales Order Product | Text | Order Product ID |
| Total Price Amount | Number | Total Price |
| Unit Price Amount | Number | Unit Price |