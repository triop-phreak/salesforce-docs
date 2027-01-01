---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0748fce9d46b69306497b1b6dc54a6555e77bf3c8f6b3f426041ed28075001
title: Automotive Cloud Mappings for Work Order Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_work_order_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_work_order_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 779a3c61146a98581a627a0f48f3b8a992f7b14964197a41baef4b05a8f030d0
description: Use the data mappings for the Work Order Line Item data source object to store information about the type of repair and maintenance done for each asset related to a work order. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Work Order Line Item

Use the data mappings for the Work Order Line Item data source object to store information about the type of repair and maintenance done for each asset related to a work order. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the default mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Discount Percent | Number | Discount |
| Duration | Number | Duration |
| Duration In Minutes | Number | Duration In Minutes |
| End Date Time | Datetime | End Date |
| Geocode Accuracy | Text | Geocode Accuracy |
| Is Closed | Text | Is Closed |
| Last Modified Date | DateTime | Last Modified Date |
| List Price Amount | Number | List Price |
| Product | Text | Product ID |
| Quantity | Number | Quantity |
| Sales Order | Text | Order ID |
| Service Appointment Count | Number | Service Appointment Count |
| Start Date Time | Datetime | Start Date |
| Subject | Text | Subject |
| Sub Total Amount | Number | Subtotal |
| Total Price Amount | Number | Total Price |
| Unit Price Amount | Number | Unit Price |
| Work Order | Text | Work Order ID |
| Work Order Item Id | Text | Work Order Item ID |
| Work Order Line Item Number | Text | Work Order Line Item Number |
| Work Order Status | Text | Status |
| Work Order Status Category | Text | Status Category |