---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d2e6075ac2927ab1e086b16c1235fce88f8a1926d1e1132171491e8e3abfdd5
title: Automotive Cloud Mappings for Asset Milestone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_asset_milestone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_asset_milestone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa0664595ad0621ab466a869abcdabe0f6e8e3f3ae6a5e8ff1f15a2002cd6afd
description: Data mappings for the Asset Milestone data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the key milestones and events related to a vehicle or spare part. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Asset Milestone

Data mappings for the Asset Milestone data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the key milestones and events related to a vehicle or spare part. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Asset Milestone Id | Text | Asset Milestone ID |
| Description | Text | Description |
| Expired Date | DateTime | Expired Date |
| Milestone Date | DateTime | Milestone Date |
| Milestone Type | Text | Milestone Type |
| Name | Text | Name |
| Stage | Text | Stage Name |
| Stage Comment | Text | Stage Comment |