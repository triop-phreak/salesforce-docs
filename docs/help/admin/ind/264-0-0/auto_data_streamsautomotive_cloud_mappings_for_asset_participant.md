---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3482b1d9fa6ff178d6c52885ac08ef6e62235b80b581b24024584917c3c17754
title: Automotive Cloud Mappings for Asset Account Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_asset_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_asset_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f89b9b5620a49cf26c8a5109205748d9fcff04fdb5ea526db474f51a7e72803d
description: Data mappings for the Asset Account Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the accounts related to an asset through its lifecycle, such as dealers, service providers, retailers, and customers. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Asset Account Participant

Data mappings for the Asset Account Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the accounts related to an asset through its lifecycle, such as dealers, service providers, retailers, and customers. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Asset Participant Id | Text | Asset Account Participant |
| From Date | DateTime | Effective Start Date |
| Participant Id | Text | Account ID |
| To Date | DateTime | Effective End Date |