---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ba9418366be8c3bacd7215d0c851e837ec37b2a4a3fb99df2665a976dba215
title: Manage Inventory with Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_manage_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab37565248a3a7406ee2c8c3b3faf6af809ffa5219085554cbd6ac62e2d35995
description: Use the Inventory Movement feature to access a product's current availability and adjust inventory buckets.
products:
  - Commerce
release: "264"
---
# Manage Inventory with Point of Sale

Use the Inventory Movement feature to access a product's current availability and adjust inventory buckets.

Point of Sale's Inventory Movement feature is designed to facilitate [Inventory Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.") tasks on the POS app. This feature provides merchants with access to a product's current availability, allowing them to adjust [inventory buckets](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_buckets.htm&release=264.0.0&type=5 "Point of Sale supports the following inventory buckets - Sellable Quantity, Allocated Quantity, Safety Stock, Quantity On Hand, Quantity In Transit, Quantity On Order, Not for sale, Returned items, and Floor/Demo items.") and designate them as "Not for Sale." Specifically, they can adjust the product's "Floor Demo," "Not for Sale" for Item Adjustments, and "Return" for Return to Vendor (RTV) transfers. These adjustments are exclusively applied at the store level, verifying their relevance to the app's current store.

## Prerequisites

- App Build: 9.6.1 or later
- [Supported POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")
- Offline Support: no

## Configure Inventory Management in Point of Sale CMS

Configure the deep link in Point of Sale CMS needed to access this feature in the Retail Cloud Point of Sale (POS) app.

1. Create a layout or use the existing one.
2. Select a cell and select **Deep Link** in the toolbar menu on the right.
3. Go to **Store Associate > Inventory Management**.
4. Select **Inventory Bucket Adjustment**.
5. Set and save your changes.![The Inventory Bucket Adjustment setting in the Select a Deep Link section of the Retail Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_inventory_mgmt_bucket_cms.png)

## View Inventory Management in Point of Sale

See how Inventory Management works in the Point of Sale (POS) app.

On the app, tap the **Inventory Bucket Adjustment** deep link. A window appears, allowing you to search for the product. You can do this by either entering or scanning the product's bar code or by using the product catalog.

![The Product Lookup Window that appears when you tap the Invetory Bucket ADjustment deep link in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_bucket_adjust_deep_link.png)

After the product is found, the product's information is shown. This information includes the current amount of product on hand and the expected amount of product available after the change.

Adjusting these buckets recalculates the product's available bucket. After confirming, it can take a few minutes for the product inventory to update.

![The Inventory Movement window in the POS app that shows how much inventory currently exists.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_move_inventory.png)