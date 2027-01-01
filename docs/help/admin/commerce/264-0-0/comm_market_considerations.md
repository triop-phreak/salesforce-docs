---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 745ae59c5118b4073dac9a9a804ace3255fee2269841bf4f68161dbc48a6e835
title: Considerations for Market and Buyer Group Setup for B2B Commerce Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_market_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_market_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86465c051f304c88154d93b3e1f8e61fb81f9d7ee309c453edfcdae6d5c1ae35
description: As you set up your market and buyer groups, keep these considerations in mind.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Market and Buyer Group Setup for B2B Commerce Stores

As you set up your market and buyer groups, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- Only the promotion segments that are assigned to the market apply to the products in the market. A store’s defaults for language, ship-to country, price book, and currency settings aren’t used after a segment is assigned to the market. These defaults don’t apply if you’re setting up a promotion segment in a buyer group.
- A product uses the lowest price found in all of the store’s price books and markets. This behavior doesn’t apply if you’re setting up a new price book in a buyer group.
- Only the entitlement policies assigned to a market are used. Entitlement policies assigned to buyer groups aren’t used.
- If you haven’t assigned a ship-to country to a market or buyer group, the store’s ship-to country is used.
- If you haven’t assigned a locale to a market, entities assigned to the market are ignored, and the store defaults are used. This behavior doesn’t apply when you assign locales to a buyer group.
- Markets assigned to a store override the default search indexing behavior. If a store has markets assigned, only the locales associated with those markets are indexed. The supported languages defined in the store’s settings aren’t indexed. To make sure a locale is indexed, assign it to a market linked to the store.