---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5de37b714002db89bdd24eab94fa5087b3e5bb91ec510eda7c53a164ab26fe83
title: Test Promotions with Cart Simulator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_cart_simulator.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_cart_simulator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 227b075cc22ae1834bb2c71aeb07057cb0b6e37f21a57c2806df2983ef59ff9b
description: Safely and quickly check promotions without submitting actual orders in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Test Promotions with Cart Simulator

Safely and quickly check promotions without submitting actual orders in Point of Sale CMS.

## Setting up the Cart

Select a store and associate IDs before adding items to your cart.

Store ID and Associate ID fields can't be changed after items are created in the cart.

## Adding Items

After you select a store and associate to simulate, you can add items by selecting the **ADD ITEMS** link below the store and associate fields. Select your items by selecting the checkbox for your item in the picker popup. You can search by UPC or a relevant product description using the search box.

## Applying a Promotion

Select a promotion from the promotion field. After selecting your promotion that you want to test, select **Apply** to apply the promotion to your current cart. You can apply multiple promotions to see how different promotion discounts stack.

After a valid promotion is applied to your cart, a new card with the promotion discount breakdown will display below the promotion cart. Select the **ORDER LEVEL DISCOUNTS** tab to see how the promotion discount is applied to the total order. Select the **ITEM LEVEL DISCOUNTS** to see how the promotion discount is applied to each item in the cart.

You can remove items or change the quantities of items to view how the promotion discount gets applied.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Cart Simulator feature doesn’t recognize or support store-level pricing.

## Resetting a Cart

After a cart is created with items in it, the **Store ID** and **Associate ID** fields can't be changed. The items in the cart may not be available at another Store ID location.

If you're testing your promotion across different Store IDs, re-create your cart by selecting Reset Cart.