---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5a93f93810f8a20f439678c6944b52c889bb507d2572c46309eac5ec14ef80
title: Automotive Cloud Mappings for Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_sales_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_sales_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8f2ef855f4e3cbfd1c5a893c1cc5cc4d8017052754056e6bc5d25911f6645f7
description: Use the data mappings for the Order data source object to store information about your order details. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Order

Use the data mappings for the Order data source object to store information about your order details. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the default mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Bill To Account | Text | Account ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Last Modified Date | DateTime | Last Modified Date |
| Name | Text | Name |
| Opportunity | Text | Opportunity ID |
| Order End Date | DateTime | Effective End Date |
| Order Number | Text | Order Number |
| Order Start Date | DateTime | Effective Start Date |
| Pricebook Id | Text | Price Book ID |
| Sales Order Id | Text | Order ID |
| Sales Order Status | Text | Status |
| Ship To Contact | Text | Ship To Contact ID |
| Total Amount | Number | Order Amount |