---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc7a488dc8b925236b19457e8daf45f76b49a232d77d37204eb272e9c77507a9
title: Automotive Cloud Mappings for Asset Warranty
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_asset_warranty_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_asset_warranty_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642acb8d6cc910509e90c07f260e14c1cea64dc0fb695c2d275ff10b4db7af98
description: Data mappings for the Asset Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the warranty terms for a specific asset, which has exclusions, exceptions, and entitlements different from the base product warranty. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Asset Warranty

Data mappings for the Asset Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the warranty terms for a specific asset, which has exclusions, exceptions, and entitlements different from the base product warranty. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Asset Warranty Number | Text | Asset Warranty Number |
| Asset Warranty Term Id | Text | Asset Warranty Term ID |
| Created By | Text | Created By ID |
| Created Date | DateTime | Created Date |
| Exchange Type | Text | Exchange Type |
| Expenses Covered End Date | DateTime | Expenses Covered End Date |
| Is Transferable | Text | Transferable |
| Labor Covered End Date | DateTime | Labor Covered End Date |
| Parts Covered End Date | DateTime | Parts Covered End Date |
| Last Modified Date | DateTime | Parts Covered |
| Price Book | Text | Price Book ID |
| Start DateTime | DateTime | Start Date |
| System Modified Stamp | Text | System Modstamp |
| Warranty Type | Text | Warranty Type |