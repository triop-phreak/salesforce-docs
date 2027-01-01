---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b7981d3d30fc39e3d57f2530d88538ba5dce63a82fd9e0a6e3d90f3155d8467
title: Inventory Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_mgmt_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb30aa552e3538fef9dd5dbc9d0aa015f4548017d9eb4d3b40f371615ff45178
description: Store inventory management lets merchants view and adjust product counts through the CMS. Full and delta inventory feeds allow for comprehensive or incremental updates from external systems. Merchants can also integrate with the Point of Sale platform to update store inventory via API calls. The system tracks inventory based on order details, decrementing counts for in-store purchases and allocating stock for online orders.
products:
  - Commerce
release: "264"
---
# Inventory Adjustments

Store inventory management lets merchants view and adjust product counts through the CMS. Full and delta inventory feeds allow for comprehensive or incremental updates from external systems. Merchants can also integrate with the Point of Sale platform to update store inventory via API calls. The system tracks inventory based on order details, decrementing counts for in-store purchases and allocating stock for online orders.

## CMS

Merchants can view and adjust store inventory for specific products via CMS by going to: **Inventory** | **Store Inventory** | **Select a store** | **Edit Inventory** for a product.

## Store Inventory Feed

Merchants can export and send store inventory details in various file formats to Point of Sale platform. These files can be processed periodically at configured intervals. Full inventory feed performs a complete refresh of inventory data in Point of Sale platform. This is done in an infrequent manner. Delta inventory feeds perform incremental changes or adjustments to the inventory level and this can be done more frequently even multiple times in a day. Refer to [Store Inventory & Pricing Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm&release=264.0.0&type=5 "The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.") to learn how to configure and schedule store inventory feeds.

## API

Merchants who manage inventory via an external inventory management system can still integrate with Point of Sale platform and update store inventory via API call. Contact your customer success manager for details about API integration.

## Transactions

When a customer places an order, Point of Sale can track the inventory based on the order details. In-store Take-Away/Carry-Out items will be decremented from store inventory. BOPIS (Buy Online Pickup In Store) and BOFIS (Buy Online Fulfill In Store) orders will mark the items as allocated and inventory will be decremented upon fulfillment. Refer to [BOPIS/Store Fulfillment Deep Links](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_bopis_store_fulfillment.htm&release=264.0.0&type=5 "Explore a detailed list of Point of Sale BOPIS/store fulfillment deep links, each with a clear description and supported context. Links include features for order status, fulfillment, history, packing, and pickup. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.") for details.