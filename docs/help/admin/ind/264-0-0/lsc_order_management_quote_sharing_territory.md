---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0339d50838640c90f0c07c9e30a9717601873426f8b88cdf34358d67c61642cc
title: Quoted Order Sharing by Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_quote_sharing_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_sharing_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42c46f8c6c39e6b7507693979ec9ea92e840acb36bd4c696d411285f3bb14d72
description: Configure territory-based quote sharing for field reps to automatically gain visibility into all previous quoted orders for accounts in their territory.
products:
  - Life Sciences
release: "264"
---
# Quoted Order Sharing by Territory

Configure territory-based quote sharing for field reps to automatically gain visibility into all previous quoted orders for accounts in their territory.

The Manage Quote Sharing batch job runs on a set schedule, evaluating territory assignments and sharing quoted orders and their related records with the correct users. Field reps can use this quote history to prepare for negotiations, compare historical pricing, and build new quoted orders faster.

Because quote records in Salesforce have no relationship to territory, Salesforce derives the territory connection through the account. An account's territory assignment is the basis for determining which users receive access to an account's quotes. Users assigned to an account's territory receive visibility into that account's quotes and related records.

When a quoted order is shared based on territory, these records are shared with the territory-assigned field rep.

- Quotes: Primary shared record linked to an account via territory assignment. Drives sharing of all child records.
- Quote Line Items: Line-level detail from a shared quoted order. Helps field reps to see line-level detail from previous quoted orders.
- Quote Line Price Adjustments: Historical pricing discounts applied to a quoted order. Helps field reps compare historical pricing discounts.

Territory-based quoted orders sharing is available on both web and iPads.

- **[Add Account to Quotes Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_sharing_territory.htm&release=264.0.0&type=5)**  
    When creating a quoted order, field reps select an account, and can then see quoted orders for other accounts in their territory.