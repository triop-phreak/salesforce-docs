---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3588f602625e1b5027aa1689aa6ce71e92e50436804f2f0cec7bedd6ad33328
title: Automotive Cloud Mappings for Asset Contact Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_datastreamsautomotive_cloud_mappings_for_asset_contact_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_datastreamsautomotive_cloud_mappings_for_asset_contact_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaac087d7ecdad2eb4fa197a738d9bebf9f7dcaa2ade83653e1a0bc0296b34cf
description: Data mappings for the Asset Contact Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the contacts related to an asset through its lifecycle, such as sales agents, service technicians, and household members. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Asset Contact Participant

Data mappings for the Asset Contact Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the contacts related to an asset through its lifecycle, such as sales agents, service technicians, and household members. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Asset Participant Id | Text | Asset Contact Participant |
| From Date | DateTime | Effective Start Date |
| Participant Id | Text | Contact ID |
| To Date | DateTime | Effective End Date |