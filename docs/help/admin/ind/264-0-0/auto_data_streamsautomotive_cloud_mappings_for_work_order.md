---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18c244ce706f5f90d3c98ba875c048a664b2e595776a8cefd1e37bdc1eaf06f4
title: Automotive Cloud Mappings for Work Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_work_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_work_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bbd7b8bc6c400538d8a591e46521d273356c2c26a1118e87d4b6ecd38774a04
description: Use the data mappings for the Work Order data source object to store information about vehicle repair and parts replacement services. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Work Order

Use the data mappings for the Work Order data source object to store information about vehicle repair and parts replacement services. These mappings are used with the Salesforce CRM connector. Customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Account | Text | Account ID |
| AccountContact | Text | Contact ID |
| Asset | Text | Asset ID |
| Case | Text | Case ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Discount Percent | Number | Discount |
| Duration | Number | Duration |
| Duration In Minutes | Number | Duration In Minutes |
| End Date Time | Datetime | End Date |
| Geocode Accuracy | Text | Geocode Accuracy |
| Grand Total Amount | Number | Grand Total |
| Is Closed | Text | Is Closed |
| Last Modified Date | DateTime | Last Modified Date |
| Line Item Count | Number | Line Items |
| Milestone Status | Text | Milestone Status |
| Price Book | Text | Price Book ID |
| Service Appointment Count | Number | Service Appointment Count |
| Start Date Time | Datetime | Start Date |
| Subject | Text | Subject |
| Sub Total Amount | Number | Subtotal |
| Tax Amount | Number | Tax |
| Total Price Amount | Number | Total Price |
| Work Order Id | Text | Work Order ID |
| Work Order Number | Text | Work Order Number |
| Work Order Status | Text | Status |