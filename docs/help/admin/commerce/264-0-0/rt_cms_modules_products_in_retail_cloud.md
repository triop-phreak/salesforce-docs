---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52db4b5f2ce30d648bdd97ccde32be72cfe6a8b9d00d4bec3e7e3ae54678b876
title: Manage Products in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_products_in_retail_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_products_in_retail_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fd93553a0a6cf2ee71f21995b9599fa5c59afe112ab6aaa7277110faa6e1b9d
description: In Point of Sale CMS, view a current product list that you imported from a product feed.
products:
  - Commerce
release: "264"
---
# Manage Products in Point of Sale CMS

In Point of Sale CMS, view a current product list that you imported from a product feed.

- Technical Prerequisites:
    
    - A configured product feed
    - An appropriate CMS user role and permissions

You can also edit existing products and create products. Both options appear in your shopping or Point of Sale (POS) app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note With [catalog unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&language=en_US&type=5) enabled, B2C Commerce becomes the source of truth for product information. Products become view-only in Point of Sale CMS, and you can't edit or create products.

## View Products

1. Select **Products | Products** in the left navigation menu.
2. Use the search field to search for a specific product, or keep scrolling to load new products.

## View Product Details

1. Select **Products | Products** in the left navigation menu.
2. Use the search field to search for a specific product, or keep scrolling to load new products.
3. Select the three vertical dots for a product.
4. Select **Product Details**.

## View a Product's Barcode

The system generates product barcodes from the product's GTIN field value.

1. Select **Products | Products** in the left navigation menu.
2. Use the search field to search for a specific product, or keep scrolling to load new products.
3. Select the three vertical dots for a product.
4. Select **Product Details**.

## Edit Product Details

1. Select **Products | Products** in the left navigation menu.
2. Use the search field to search for a specific product, or keep scrolling to load new products.
3. Select the three vertical dots for a product.
4. Select **Edit**.
5. Edit any field values.
6. Select **Save**.

## Add a New Product

1. Select **Products | Products** in the left navigation menu.
2. Select **Add Product** in the upper right.
3. Fill out all required fields.
4. Select **Save**.

## Add a Gift Card

1. Select **Products | Products** in the left navigation menu.
2. Select the down arrow on **Add Product**.
3. Select **Add Gift Card**.
4. Fill out a denomination label.
5. Fill out all required fields.
6. Select **Save**.

## Delete Products

1. Select **Products | Products** in the left navigation menu.
2. Use the search field to search for a specific product, or keep scrolling to load new products.
3. Select the products that you want to delete by clicking the product card. Selected products appear with a blue check.
4. Select **Delete**.

To deselect products, click the product again, or clear all selected items by clicking the cross icon.

## Known Issues and Restrictions

If you imported a product through a feed and then changed that product in Point of Sale CMS, the changes don't persist through the next feed import cycle.

A feed import doesn't affect any product that you created in Point of Sale CMS, and changes made to it remain.