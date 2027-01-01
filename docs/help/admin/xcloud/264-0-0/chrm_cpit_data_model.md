---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95abbce3ba3462b7cf96b5aabd76fa1af327f2137bcb04e05574e8d65035d6d4
title: Channel Partner Inventory Tracking Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_cpit_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_cpit_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72dd99c2e6d2dc199eb2ad25cda809a6538aae526fff20a77169b0f48817b430
description: The Channel Partner Inventory Tracking Cloud data model includes objects and fields that you can use to store information about your channel partner inventory tracking operations. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Channel Partner Inventory Tracking Data Model

The Channel Partner Inventory Tracking Cloud data model includes objects and fields that you can use to store information about your channel partner inventory tracking operations. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

Use these objects to store information about your entire channel partner inventory tracking operations.

![Data model showing objects related to channel partner inventory tracking.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/MfgrCloud_Channel_partnerInventoryTracing_DataModel.png)

Channel Partner Inventory Tracking Objects  
| Object | Description |
| --- | --- |
| Transaction Journal | Stores information about transactions, such as points of sales and point of sale returns. |
| Partner Unsold Inventory | Stores the unsold quantity of inventory available with the partner. |
| Partner Unsold Inventory Ledger | Stores the remaining quantity of unsold inventory available with the partner and also calculates onhold quantities. |
| Rebate Program | Stores rebate programs your organization runs with a single account, all accounts, or specific list of accounts. |
| Program Rebate Type Product | Stores a junction between a program rebate type and a product. |
| Price Protection Term | Stores all price protection term records. |
| Rebate Program Member | Stores information about members of a rebate program, eligible for rebate payments. |
| Rebate Partner Special Pricing Term | Stores information about the special pricing term for a ship and debit program. |