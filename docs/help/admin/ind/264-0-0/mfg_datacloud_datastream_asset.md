---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34d345f7307349247b5fc46657f8eb34f05990538484ef3cdbad2aca5aba9ff9
title: Manufacturing Cloud Mappings for Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d84af57dc0d64120f5a26dca5e946473bd7f9a6612b7b9334a24316f6eaa5e7
description: These data mappings are for the Asset data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about all the assets that customers purchase, such as products, parts, and accessories. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Asset

These data mappings are for the Asset data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about all the assets that customers purchase, such as products, parts, and accessories. You can customize the mappings to meet your needs.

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
| Asset Id | Text | Asset ID |
| Account Contact | Text | Account ID |
| Asset Level | Text | Asset Level |
| Asset Name | Text | Asset Name |
| Asset Quantity | Text | Asset Quantity |
| Asset Status | Text | Status |
| Bill To Account | Text | Account ID |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Digital Asset Status | Text | Digital Asset Status |
| Last Modified Date | DateTime | Last Modified Date |
| Latitude | Number | Latitude |
| Longitude | Number | Longitude |
| Manufactured Date | DateTime | Manufactured Date |
| Owner User Id | Text | Owner ID |
| Parent Asset | Text | Parent Asset ID |
| Price | Number | Price |
| Product | Text | Product ID |
| Product Code | Text | Product Code |
| Product Description | Text | Product Description |
| Product Family | Text | Product Family |
| Purchase Date | DateTime | Purchase Date |
| Root Asset | Text | Root Asset ID |
| Serial Number | Text | Serial Number |
| Unique Identifier | Text | Unique Identifier |
| Usage End Date Time | DateTime | Usage End Date |
| Vehicle | Text | Vehicle |