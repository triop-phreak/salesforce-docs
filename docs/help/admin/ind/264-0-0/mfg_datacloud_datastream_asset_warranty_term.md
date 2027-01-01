---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 069be5a8812272cd9dc4bbbccdc0663f86195f5c2df7abab8bed8cd1034a9714
title: Manufacturing Cloud Mappings for Asset Warranty
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_asset_warranty_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_asset_warranty_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2632c81aa66a4dc16f409b839172bd1f09bec9aa0b3efbcb06577baaa0756a07
description: These data mappings are for the Asset Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about warranty terms that have exclusions, exceptions, and entitlements different from the base product warranty for a specific asset. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Asset Warranty

These data mappings are for the Asset Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about warranty terms that have exclusions, exceptions, and entitlements different from the base product warranty for a specific asset. You can customize the mappings to meet your needs.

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
| Asset | Text | Asset ID |
| Asset Warranty Number | Text | Asset Warranty Number |
| Asset Warranty Term Id | Text | Asset Warranty Term ID |
| Created By | Text | Created By ID |
| Created Date | DateTime | Created Date |
| End DateTime | Text | End Date |
| Exchange Type | Text | Exchange Type |
| Exclusion Term | Text | Exclusion Term |
| Expenses Covered End Date | DateTime | Expenses Covered End Date |
| Expenses Covered Percent | Number | Expenses Covered |
| Is Transferable | Text | Transferable |
| Labor Covered End Date | DateTime | Labor Covered End Date |
| Labor Covered Percent | Number | Labor Covered |
| Parts Covered End Date | DateTime | Parts Covered End Date |
| Parts Covered Percent | Number | Parts Covered |
| Price Book | Text | Price Book |
| Start DateTime | DateTime | Start Date |
| Warranty Term | Text | Warranty Term |
| Warranty Type | Text | Warranty Type |