---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2569b5b49f6a609470da51eeb71e3fd424f32de8b7bc8bd7cc92134eb9c55c8
title: View Product Inventory in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_view_product_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 013ce9a6fbb7fe331b367861848b1c625bc46c14b05e2bfabc59ef8de37e6f7c
description: View inventory at the item or variant group level, and based on inventory buckets.
products:
  - Commerce
release: "264"
---
# View Product Inventory in Point of Sale

View inventory at the item or variant group level, and based on inventory buckets.

## Prerequisites

- Modern POS App Build: 7.14.5 or greater
- [Supported POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")
- Offline Support: no

## Configure Inventory Overview in Point of Sale CMS

Configure the deep link in Point of Sale CMS needed to access this feature in the Retail Cloud Point of Sale (POS) app.

### Configuring Deep Link

Configure a deep link to access Inventory Overview on the POS app.

1. Edit a layout, hamburger menu, or a tab.
2. Using the deep link picker, go to **Store Associate > Inventory Management**.
3. Select **Inventory Overview**.
4. Save your changes.![The Inventory Management Deep Link in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_set_deep_link.png)

### Configuring Store Search

This is optional, but you can set the radius to search for inventory for all stores within the set area. This can be helpful in cases where the number of stores is limited and spread out.

1. Go to **Store Management > Store Settings > Modules > Search**.
2. Under **Maximum distance to search nearby stores**, enter the distance in km.
3. Save your changes. ![Configuring the Search module for Store Inventory in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_config_store_search.png)

## View Product Inventory In POS

See how inventory displays in the Point of Sale (POS) app.

### Accessing Report

Tap the **Inventory Overview** deep link to open a window with a report filter. In this window, you can filter results by entering product keywords. Product keywords include the title, description, ID, or variant. Or, scan the product ID. Results are limited to 2,000. You can also filter by inventory bucket and condition. Group results by either product ID or variant group ID.![The Inventory Overview Report Filter in the POS app with a build later than 10.7.1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_report_filter.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The scanner lookup is only available for app builds 10.9.1 or greater. The filter window is only available in app builds 10.7.1 or later. In app builds before 10.7.1, the deep link takes you directly to the Inventory Overview report. You can still apply filters by tapping the filter icons in the upper right.![The Inventory Overview filters in the POS app in an app build before 10.7.1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_app_filters.jpg)

In the report, each product displays its inventory counts, along with product details. See the table for descriptions:

 
| Inventory Count | Description |
| --- | --- |
| On Hand | Total amount of products in store |
| Available | Total amount of products in-store and available for sale |
| On Order | Total amount of products in inventory but not yet in transit, usually sourced from the brand's ERP |
| Not For Sale | Total amount of products not available for sale |
| Safety Stock | Total amount of products reserved as safety stock, typically used if inventory fluctuates |
| Allocated | Total amount of products allocated, for example a customer purchases a product online at the store |
| In Transit | Total amount of products being shipped to the store |
| Floor Demo | Total amount of products used for floor demos |
| Returned Items | Total amount of products that have been returned |