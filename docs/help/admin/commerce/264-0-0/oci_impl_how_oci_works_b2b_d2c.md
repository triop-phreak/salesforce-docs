---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0256ab2e31ae9982992ee10d432daa00fc77cb5c839f117d45abc59203f8187
title: How Omnichannel Inventory Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_how_oci_works_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_how_oci_works_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0fbbef0992ba245b7a2d245fddcf08781e0a11052d40e91358b9e4a3594341b
description: Review the typical flow when using Omnichannel Inventory with Salesforce Order Management and B2B Commerce and D2C Commerce.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# How Omnichannel Inventory Works

Review the typical flow when using Omnichannel Inventory with Salesforce Order Management and B2B Commerce and D2C Commerce.

1. Create a location graph in Omnichannel Inventory.
2. Add your products and locations to your Commerce store.
3. Add stock keeping unit (SKU) availability data from an external inventory management system, such as a WMS or ERP, to Omnichannel Inventory. The SKU is the unique identifier for all three systems (Omnichannel Inventory, store, and WMS/ERP.)
4. Integrate Order Management with your Commerce store.
5. Integrate Omnichannel Inventory with your store by adding the inventory lists based on the location graph and the inventory availability data feed.
6. After the integration is complete, when a shopper places an order, the store sends the data to Order Management.
7. Order Management communicates with Omnichannel Inventory to identify product availability and route reservations to fulfillment locations.
8. As locations fulfill the order, Order Management communicates with Omnichannel Inventory to adjust the corresponding reservations and inventory levels in Omnichannel Inventory.
9. Your external inventory management system regularly sends stock-level updates to Omnichannel Inventory, which then sends the updated availability data to the store.