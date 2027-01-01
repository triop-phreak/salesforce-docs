---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b89255318a5848a19f92880ffbde8381adba4a37057051d90830cd92bb9cd6a
title: Omnichannel Inventory Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_omnichannel_inventory_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dc3ec9140a7e0abc8a5f62904ba6b05b20d9c94b2a56e631261f608becf83dd
description: Connect Omnichannel Inventory with B2C Commerce, B2B Commerce, Salesforce Order Management, and your back-office systems to optimize fulfillment across your network of stores and distribution centers.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Omnichannel Inventory Integrations

Connect Omnichannel Inventory with B2C Commerce, B2B Commerce, Salesforce Order Management, and your back-office systems to optimize fulfillment across your network of stores and distribution centers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## B2C Commerce

When you integrate Omnichannel Inventory with B2C Commerce, your shoppers can rely on an accurate view of what inventory is available for purchase across all your digital channels. With the B2C Commerce native integration, you can:

- Import inventory data into Omnichannel Inventory from external sources
- Connect Omnichannel Inventory to external sales channels and customize inventory experiences
- Get near real-time inventory availability data across all your digital channels
- Segment inventory for specific storefronts using location groups
- Set up inventory sharing from multiple locations, stores, and distribution centers
- Enable ship from store, curbside pickup, and buy online, pick up in store

Keep these considerations in mind when integrating Omnichannel Inventory with B2C Commerce.

- Omnichannel Inventory doesn’t support perpetual availability for individual inventory records. However, you can implement similar functionality in these ways.
    - Use a B2C Commerce inventory list’s Default In-Stock setting. When an order uses an inventory list with Default In-Stock turned on, products not on the list are available. However, those products aren’t included in reservation requests. If you use Default In-Stock this way, customize your order workflow to create and manage reservations for those products.
    - In Omnichannel Inventory, set a product’s available inventory at one or more locations to 999999999. In B2C Commerce, handle that product normally. In this case, customize your order workflow to fulfill orders for that product at an appropriate location.
- Before refreshing a Salesforce sandbox org that’s integrated with a B2C Commerce instance, log a case with Salesforce Customer Support. Support reconnects the refreshed org to your B2C Commerce instance.
- If you experience issues with the integration, or want to disconnect your B2C Commerce instance from Omnichannel Inventory, log a case with Salesforce Customer Support. Before doing so, consider these recommendations:
    - Identify which inventory reservations are made in each system and handle them appropriately.
    - If you plan to turn on the integration again, maintain the Omnichannel Inventory data import processes. By keeping them active, the data cache is up to date when you turn the integration back on.

## B2B and D2C Commerce

If you’re using B2B Commerce with Salesforce Order Management and Omnichannel Inventory, you can access all the Salesforce Commerce APIs and Connect REST APIs for Omnichannel Inventory. However, if your B2B or D2C store integrates Omnichannel Inventory and you offer express payment options at checkout, then orders placed using those methods fail. Express checkout payment options don’t support inventory checks.

Use the APIs to:

- Create integrations in your B2B storefront using Omnichannel Inventory functionality to power custom-built experiences for inventory
- Execute and manage inventory allocation flows using Connect REST APIs with Salesforce Order Management

## Salesforce Order Management

With the Order Management native integration with Omnichannel Inventory, you can:

- Import inventory data into Omnichannel Inventory from external sources
- Connect Omnichannel Inventory to external sales channels and customize inventory experiences
- Get inventory availability data for SKUs, locations, and location groups
- Transfer reservations from a location group to a location or from one location to another location
- Release reservations from a location group and its locations during cancellations
- Fulfill reservations from a location group and its locations
- Unlock distributed order management tools for enhanced order management functionality

## External Systems

Omnichannel Inventory uses headless APIs to retrieve inventory updates from your back-office system and provide real-time availability on your storefront. When shoppers add items to their online shopping carts and submit their orders, Omnichannel Inventory reserves inventory items and updates the inventory counts in your back-office system.

To import inventory from an external source into Omnichannel Inventory, use the Omnichannel Inventory headless API for imports.

#### See Also

- [Omnichannel Inventory Headless API Endpoints](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_headless_apis.htm&release=264.0.0&type=5 "Connect your Omnichannel Inventory service to your storefront and order management systems using Salesforce Commerce API endpoints. Import and upload inventory files, retrieve inventory updates from your back-office system, provide real-time availability data, and manage reservations. Maintain accurate inventory levels and ensure product availability across multiple channels.")
- [Omnichannel Inventory Connect REST APIs](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_connect_rest_apis.htm&release=264.0.0&type=5 "Connect your inventory management process by connecting your Omnichannel Inventory service to Salesforce Platform apps. Use the Connect REST APIs to import and upload inventory files, access real-time inventory availability, and manage reservations.")
- [Omnichannel Inventory APIs for B2B and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_apis.htm&release=264.0.0&type=5 "Get near real-time inventory availability, streamlined reservation processing, and location-based order fulfillment with Salesforce APIs and Omnichannel Inventory. Provide customers with accurate inventory information and efficient order management.")
- [Troubleshooting the Omnichannel Inventory Integration](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/topics/b2c_troubleshooting_omnichannel_inventory_integration.html)