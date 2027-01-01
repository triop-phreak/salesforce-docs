---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84f4ef2983a772aa5c59b658142631f2f190358ad5771ff72996c1b11d44fd3b
title: New Connect REST APIs in Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_manufacturing_new_and_changed_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_manufacturing_new_and_changed_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 299715c015a10a5fd150e7ca4e2f08f2f0d020cc98421d014f10c74f4fafc2ca
description: Do more with the new Connect REST API resources available in Manufacturing.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Manufacturing

Do more with the new Connect REST API resources available in Manufacturing.

Flatten account hierarchies to speed up reporting and analytics

Turn multi-level account hierarchy trees into flat records with the Flatten Account Internal Organization Unit Hierarchy API. It eliminates the need to add parent-child links every time you run a report. This API pre-computes each account's full lineage and stores it in one row. The reports and dashboards can now filter by any level of the hierarchy with a single indexed lookup.

This change applies to Manufacturing Cloud in Enterprise, Performance, and Unlimited editions.

Retail organizations structure accounts as hierarchies that enable them to have a global headquarters rolling down through regions to individual stores. Without flattening, answering "which stores belong to this region?" requires walking the hierarchy tree link-by-link at query time, thereby slowing down reports and analytics. The flattened hierarchy stores each account's complete ancestor chain (up to 15 levels) in columns AccountLevel01 through AccountLevel15, alongside two role flags, IsStoreRole and IsPromotionRole. These role flags identify whether the account is a retail store or promotion participant. Reports can filter on any ancestor level instantly, without joins or recursive queries.

Call the Flatten Account Internal Organization Unit Hierarchy Connect API with an internal organization unit ID and a list of up to 2,000 account IDs. The API computes the ancestor chain for each account within that internal organization unit, compares the result against existing flattened records, and upserts only what has changed. Accounts not in the specified business unit are returned as failed records. The process inserts new records and updates modified records but never deletes existing rows.

Make a POST request to the new `/connect/industries/retail/flatten-account-iou-hierarchy` resource.

Search the product catalog, optionally filtered by assortment

Make a POST request to the new `/connect/macz/products/search` resource.

Browse the product catalog with pricing and category details, optionally filtered by assortment

Make a POST request to the new `/connect/macz/products` resource.

Get the product assortments available to an account

Make a POST request to the new `/connect/macz/assortments` resource.

Get the products a customer previously ordered, with quantities aggregated by unit of measure

Make a POST request to the new `/connect/macz/historical-product` resource.

Get the valid delivery date range for an order based on lead-time configuration

Make a POST request to the new `/connect/macz/order-delivery-date` resource.

Place an order in one request by submitting its products, pricing, and tax preferences together

Make a POST request to the new `/connect/macz/place-order` resource.

Get instant pricing for order products

Make a POST request to the new `/connect/macz/get-instant-price` resource.