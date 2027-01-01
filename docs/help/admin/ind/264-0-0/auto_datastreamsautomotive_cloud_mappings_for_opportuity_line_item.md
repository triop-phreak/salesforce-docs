---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17d9fc72ccacd53e13a7cd3b446472b560fc91107bf43cf015153aa82b28955a
title: Automotive Cloud Mappings for Opportunity Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_datastreamsautomotive_cloud_mappings_for_opportuity_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_datastreamsautomotive_cloud_mappings_for_opportuity_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43a94fa1132d5a9a76fd237dff61af542ef2198e1289cca0346b0a3b8145916
description: Data mappings for the Opportunity Line Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the products and services that potential customers are interested in. You can customize the mappings to meet your needs.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Mappings for Opportunity Line Item

Data mappings for the Opportunity Line Item data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the products and services that potential customers are interested in. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Field Type | Data Source Object Field |
| --- | --- | --- |
| Created Date | DateTime | Created Date |
| Last Modified Date | DateTime | Last Modified Date |
| List Price Amount | Number | List Price |
| Opportunity | Text | Opportunity ID |
| Opportunity Product Id | Text | Line Item ID |
| Pricebook Entry | Text | Price Book Entry ID |
| Product | Text | Product ID |
| Product Quantity | Number | Product Quantity |
| Subtotal Amount | Number | Subtotal |
| Total Price Amount | Number | Total Price |