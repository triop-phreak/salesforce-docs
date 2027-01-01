---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 536f566115f59a65693f21008e63d51c06e52f1662a43ad4571b1f77fb2c24cb
title: Automotive Cloud Mappings for Transaction Journal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_streamsautomotive_cloud_mappings_for_loyalty_transaction_journal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_streamsautomotive_cloud_mappings_for_loyalty_transaction_journal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18a2b9a45e7b9f602de68e72db8e1a374aca85f9b2f24b12be417783daf8ac4f
description: Data mappings for the Transaction Journal data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the parts and accessories sales reports submitted by dealers and use this information to calculate dealer incentives. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Transaction Journal

Data mappings for the Transaction Journal data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the parts and accessories sales reports submitted by dealers and use this information to calculate dealer incentives. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Activity Date | Text | Activity Date |
| Created Date | DateTime | Created Date |
| External Record Id | Text | Reference Record Id |
| Journal Date | Text | Journal Date |
| Last Modified Date | DateTime | Last Modified Date |
| Loyalty Transaction Journal | Text | Transaction Journal ID |
| Name | Text | Name |
| Product | Text | Product ID |
| Transaction Amount | Number | Transaction Amount |
| Transaction Quantity | Number | Transaction Quantity |