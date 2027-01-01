---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b5e76443b639791afc826e591690b2ea7ad9450ade7cca4035fe27d83f2b9a8
title: Assetized Root Order Items and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_assetized_root_order_items_and_orders_231206.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_assetized_root_order_items_and_orders_231206.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52fb147eccabc4b791d2fcfe2c4a67c1e080c502b816b67ba1e52ae193986ba4
description: A root order item or order is Assetized when all its associated items have been converted in the Salesforce database to assets (for commercial products) or inventory items (for technical products).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assetized Root Order Items and Orders

A root order item or order is _Assetized_ when all its associated items have been converted in the Salesforce database to assets (for commercial products) or inventory items (for technical products).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For MACD orders (that is, orders that adjust previously completed orders), a root order item or order is _assetized_ when all of the changes have been applied to the original records.

For more information about inventory items, follow the link below:

- [Technical Inventory](https://help.salesforce.com/s/articleView?id=ind.comms_t_technical_inventory_237816.htm&release=264.0.0&type=5 "Technical Inventory refers to all the items, such as inventory items, in the Technical Catalog.")

Key concepts about assetization:

- A root order item can be assetized even if the other root order items aren't ready for assetization. See [Staged Assetization](https://help.salesforce.com/s/articleView?id=ind.comms_t_staged_assetization_231282.htm&release=264.0.0&type=5 "Staged Assetization means that top-level order items and their children can complete assetization even when other top-level order items in the same order are still in process.")
- Child order items are not assetized, regardless of their state, until their parent root order item is assetized. That is, the entire root order item and all its child order items are assetized at once.
- Industries Order Management: For assetizing an entire order, a fulfillment designer places an out of the box **Assetize** Auto Task orchestration item near the end of the orchestration plan. When this task runs, it creates assets for commercial items, and inventory items for technical products. Additionally, when the Orchestration Plan completes, assetization is invoked again to update assets for commercial items (but not to update inventory items for technical products).
- Industries Order Management: If no **Assetize** auto task exists in the orchestration plan, then inventory items are not created. However, commercial items are still assetized, regardless of whether there's an **Assetize** auto task in the orchestration plan.
- Industries Order Management Plus: Orders are automatically assetized when the order is activated. Both assets and inventory items are created.