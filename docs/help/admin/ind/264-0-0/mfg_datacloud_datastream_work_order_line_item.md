---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12eab135c8f23dc6bccd319886f9e240d5952844a1f3607e22dbe680f68f5ace
title: Manufacturing Cloud Mappings for Work Order Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_work_order_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_work_order_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3713237673095896a0c5abf250cb0059e3f3395fbd78050ce07823dbd9efd870
description: These data mappings are for the Work Order Line Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the type of repair and maintenance done for each asset related to a work order. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Work Order Line Item

These data mappings are for the Work Order Line Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the type of repair and maintenance done for each asset related to a work order. You can customize the mappings to meet your needs.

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

Here are the default mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Discount Percent | Percent | Discount |
| Duration | Number | Duration |
| Duration In Minutes | Number | Duration In Minutes |
| End Date Time | DateTime | End Date |
| Geocode Accuracy | Text | Geocode Accuracy |
| Is Closed | Text | Is Closed |
| List Price Amount | Number | List Price |
| Location | Text | Location ID |
| Parent Work Order Item | Text | Parent Work Order Item ID |
| Product | Text | Product ID |
| Last Modified Date | DateTime | Last Modified Date |
| Quantity | Number | Quantity |
| Root Work Order Item | Text | Root Work Order Item ID |
| Sales Order | Text | Order ID |
| Service Appointment Count | Number | Service Appointment Count |
| Start Date Time | DateTime | Start Date |
| Sub Total Amount | Number | Subtotal |
| Subject | Text | Subject |
| Total Price Amount | Number | Total Price |
| Unit Price Amount | Number | Unit Price |
| Work Order | Text | Work Order ID |
| Work Order Item Id | Text | Work Order Item ID |
| Work Order Item Priority | Text | Priority |
| Work Order Line Item Number | Text | Work Order Line Item Number |
| Work Order Status | Text | Status |
| Work Order Status Category | Text | Status Category |