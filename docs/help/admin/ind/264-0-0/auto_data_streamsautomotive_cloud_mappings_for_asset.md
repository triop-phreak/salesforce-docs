---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac201fa6afc6255b7cce29d4399eea86bc171a4d4ca2198d42978fec44be8cd2
title: Automotive Cloud Mappings for Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19f4c15c4989dfb9c706dbdb8249dc7fc09a36cc3c870fc89d833813c0b398c1
description: Data mappings for the Asset data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the assets purchased by customers, such as vehicles, parts, and accessories. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Asset

Data mappings for the Asset data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the assets purchased by customers, such as vehicles, parts, and accessories. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset Id | Text | Asset ID |
| Account Contact | Text | Account ID |
| Asset Level | Text | Asset Level |
| Asset Name | Text | Asset Name |
| Asset Quantity | Number | Asset Quantity |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Digital Asset Status | Text | Digital Asset Status |
| Last Modified Date | DateTime | Last Modified Date |
| Latitude | Number | Latitude |
| Longitude | Number | Longitude |
| Manufacture Date | DateTime | Manufactured Date |
| Product | Text | Product ID |
| Price | Number | Price |
| Product Code | Text | Product Code |
| Product Description | Text | Product Description |
| Product Family | Text | Product Family |
| Purchase Date | DateTime | Purchase Date |
| Serial Number | Text | Serial Number |
| Unique Identifier | Text | Unique Identifier |
| Vehicle | Text | Vehicle |