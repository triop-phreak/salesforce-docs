---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69936faab4f00404c1ba5ff0b357e181e0a6863a284691eb50b53877683ff6d6
title: Manufacturing Cloud Mappings for Work Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_work_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_work_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54cfa5bedfccf4bc039be424a772977cda9e9ba0a153e1b0c28c90667b999c84
description: These data mappings are for the Work Order data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about asset repair and replacement services. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Work Order

These data mappings are for the Work Order data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about asset repair and replacement services. You can customize the mappings to meet your needs.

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
| Account | Text | Account ID |
| AccountContact | Text | Contact ID |
| Asset | Text | Asset ID |
| Case | Text | Case ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Discount Percent | Percent | Discount |
| Duration | Number | Duration |
| Duration In Minutes | Number | Duration In Minutes |
| End Date Time | DateTime | End Date |
| Geocode Accuracy | Text | Geocode Accuracy |
| Grand Total Amount | Number | Grand Total |
| Is Closed | Text | Is Closed |
| Last Modified Date | DateTime | Last Modified Date |
| Line Item Count | Number | Line Items |
| Location | Text | Location ID |
| Milestone Status | Text | Milestone Status |
| Owner | Text | Owner ID |
| Parent Work Order | Text | Parent Work Order ID |
| Root Work Order | Text | Root Work Order ID |
| Service Appointment Count | Number | Service Appointment Count |
| Start Date Time | DateTime | Start Date |
| Sub Total Amount | Number | Subtotal |
| Subject | Text | Subject |
| Tax Amount | Number | Tax |
| Total Price Amount | Number | Total Price |
| Work Order Id | Text | Work Order ID |
| Work Order Number | Text | Work Order Number |
| Work Order Priority | Text | Priority |
| Work Order Status | Text | Status |
| Work Order Status Category | Text | Status Category |