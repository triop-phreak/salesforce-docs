---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e94928ee76817cdbbe6d16411e9227228f917e78d8bf6aeb1f12a156a7d36a7e
title: Automotive Cloud Mappings for Opportunity Preferred Seller
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_datastreamsautomotive_cloud_mappings_for_opportuity_preferred_seller.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_datastreamsautomotive_cloud_mappings_for_opportuity_preferred_seller.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b519308676f1364bd2bd1e391a0a5d6715084800142dba882ec4b2e93f02e49
description: Data mappings for the Opportunity Preferred Seller data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about a potential customer’s dealership preferences, or the source that generated the lead. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Opportunity Preferred Seller

Data mappings for the Opportunity Preferred Seller data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about a potential customer’s dealership preferences, or the source that generated the lead. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Account | Text | Account ID |
| Contact | Text | Contact ID |
| Opportunity | Text | Opportunity ID |
| Opportunity Seller Role | Text | Account Role |
| Lead Preferred Seller Id | Text | Lead Preferred Seller ID |
| Name | Text | Lead Preferred Seller Name |