---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15eac40e24278d527de7911079cea5d4140fc8936940a220032fbd024af2d2ee
title: Manufacturing Cloud Mappings for Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_sales_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_sales_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e77c40ab417ced2a2baf7b0101ebde84bae3016441c925f530709b3f9454aee2
description: These data mappings are for the Order data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about orders booked for product sales. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Order

These data mappings are for the Order data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about orders booked for product sales. You can customize the mappings to meet your needs.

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
| Bill To Account | Text | Account ID |
| Bill To Contact | Text | Bill To Contact ID |
| Created Date | DateTime | Created Date |
| Description | Text | Effective Start Date |
| Last Modified Date | DateTime | Contact ID |
| Name | Text | Effective End Date |
| Opportunity | Text | Opportunity ID |
| Order End Date | DateTime | Order End Date |
| Order Number | Text | Order Number |
| Order Start Date | DateTime | Order Start Date |
| Sales Order Id | Text | Order ID |
| Sales Order Status | Text | Status |
| Sales Order Type | Text | Order Type |
| Ship To Contact | Text | Ship To Contact ID |
| Total Amount | Number | Order Amount |