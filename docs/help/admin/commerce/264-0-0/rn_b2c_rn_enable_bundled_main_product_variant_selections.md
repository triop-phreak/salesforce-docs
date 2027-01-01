---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4174c193acf274658ccca67597cd1232ccce10e037784ac9c6b8e079ab19482a
title: Update Main Product Variants for a Bundled Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_enable_bundled_main_product_variant_selections.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enable_bundled_main_product_variant_selections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f7732f5bff1c95fae2caa606888a81a49c3a87816272dc5988dbc340d43b54
description: You can now update a main product variant in a bundled line item. This change allows shoppers to select a main product variant when adding a bundled line item to a cart. For example, a product bundle contains a belt and a T-shirt. The T-shirt is a main product with red, blue, and green variations. When the shopper adds the product bundle to a basket, the belt and T-shirt are added as bundled items, and the shopper can select a T-shirt color, one of the T-shirt variants. Previously, the API didn’t support selecting a main product variant when a main product was included in a line item bundle.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Main Product Variants for a Bundled Line Item

You can now update a main product variant in a bundled line item. This change allows shoppers to select a main product variant when adding a bundled line item to a cart. For example, a product bundle contains a belt and a T-shirt. The T-shirt is a main product with red, blue, and green variations. When the shopper adds the product bundle to a basket, the belt and T-shirt are added as bundled items, and the shopper can select a T-shirt color, one of the T-shirt variants. Previously, the API didn’t support selecting a main product variant when a main product was included in a line item bundle.

How: The API selects the T-shirt bundled item by its item ID and selects one of the main product variations by patching the corresponding product ID.

You can update these properties using `(PATCH /baskets/[basketId]/items/[itemId])` .

- `productId`
- `isGift`
- giftMessage
- Custom properties