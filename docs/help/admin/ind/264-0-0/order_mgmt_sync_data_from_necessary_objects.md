---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63898de6cd5db54a2ec5422e7a92222e7f79462f75f4a5c09e3878a5758ec2a3
title: Sync Data from Necessary Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_sync_data_from_necessary_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_sync_data_from_necessary_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b07136c1f0bbc3183d1a41230bfda7bed28ce51f506b9cac83c4b07255a5115
description: The Einstein Discovery model needs features from specific objects to generate predictions about in-progress orders that are at risk of delay.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Sync Data from Necessary Objects

The Einstein Discovery model needs features from specific objects to generate predictions about in-progress orders that are at risk of delay.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRM for Comms Admin, and Order Management licenses</td></tr></tbody></table>

Add these items to the data sync.

- Account
- Orchestration Item
- Orchestration Item Definition
- Order
- Order Member
- Order Item
- Product
    
    Ensure that these fields are synced.
- | Object | Field |
    | --- | --- |
    | Account | Account ID |
    | Account | Account Name |
    | Orchestration Item | Jeopardy Status |
    | Orchestration Item | Orchestration Item Definition |
    | Orchestration Item | Orchestration Item Name |
    | Orchestration Item | Orchestration Item Type |
    | Orchestration Item | Orchestration Plan |
    | Orchestration Item | Record ID |
    | Orchestration Item | State |
    | Orchestration Item | Timestamp (Completed) |
    | Orchestration Item | Timestamp (Ready) |
    | Orchestration Item | Timestamp (Running) |
    | Orchestration Item Definition | Item Length |
    | Orchestration Item Definition | Length Unit |
    | Orchestration Item Definition | Timeout (ms) |
    | Order | Account ID |
    | Order | Activated Date |
    | Order | Due Date |
    | Order | Jeopardy Status |
    | Order | Orchestration Plan |
    | Order | Order ID |
    | Order | Order Name |
    | Order | Order Number |
    | Order | Order Start Date |
    | Order | Order Status |
    | Order | Parent Order |
    | Order | Quote |
    | Order | Requested Completion Date |
    | Order Member | Address Validation Result |
    | Order Member | City |
    | Order Member | Order |
    | Order Member | Postal Code |
    | Order Member | Serviceability Data |
    | Order Item | Order ID |
    | Order Item | Parent Item ID |
    | Order Item | Product ID |
    | Product | Product Family |
    | Product | Product ID |
    | Product | Product Name |