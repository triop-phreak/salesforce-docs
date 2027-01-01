---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93131a93226018b786d9b2a4b99399dce4e83f2d470404dde8446fc1e7bf6c4d
title: Child Line Items in the Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_child_line_items_in_the_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_child_line_items_in_the_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06876040f5780270105fee913267b32b149a4860f8036267d3c8023d94266d07
description: You can expand the Industries CPQ Cart's items to see its child items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Child Line Items in the Cart

You can expand the Industries CPQ Cart's items to see its child items.

The Cart has the following tabs:

- Cart: Displays all of the items in the cart
- Promotions: Displays only the promotions in the cart

Click the arrow to the left of an item name to expand it and see its child items.

![A line item is expanded, revealing a child line item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_promotion_expand01.jpg)

![A line item is expanded, revealing a child line item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_promotion_expand02.jpg)

![Expand arrow for a product bundle in the Cart with an energy product example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/fixedenergycart.png)

A blue flag ![Blue Flag](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/blueflag.png) indicates that the item is a draft line item. An orange flag ![Red Flag](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/orangeflag.png) indicates that the item is an asset.

![Blue and orange flags on line items in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_flags.jpg)

You can click any price to adjust it and see the price details.

![A price adjustment, showing the old price in strikethrough text and the new price highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_pricebuttons.jpg)

- The **Change Price** button resembles a pencil.
- The **Price Details** button is a lowercase _i_ in a circle.

On the far right, click the **Show Actions** button to reveal actions:

- **Inspect**
- **Clone**
- **Configure**
- [Delete](https://help.salesforce.com/s/articleView?id=ind.comms_delete_a_line_item_from_the_cart.htm&release=264.0.0&type=5 "Delete line items from the Cart. You can remove products from the Cart without having to detach the promotions applied to these products first in Spring '22 and later. Promotions’ eligibility is evaluated after the product is removed. The promotion is removed or kept based on the evaluation results")

![The Show Actions menu location in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_showactions.jpg)

![The Show Actions menu with Inspect, Clone, Configure, and Delete commands.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/lineitemmenu.png)

## Cardinality: Minimum and Maximum Quantities

Most order line items have a minimum and maximum value allowed, which Industries Cart enforces in the Quantity for each line item. In the EPC database, the product data model defines the cardinality of product child items, which are displayed as order line items in Industries Cart. Cardinality is like a rule that ensures you specify the right quantities in the cart: not too many, and not too few.

For example, a business account may be allowed to purchase up to two Complete TV products, with the purchase of the product optional. In this case, the underlying EPC data model defines the following cardinality for the Complete TV product:

- Minimum: 0
- Maximum: 2

With this cardinality defined, if you try to specify a quantity of 3, the cart notifies you that you can only add up to 2 Complete TV products.

See [Cardinality of Child Products in a Bundle](https://help.salesforce.com/s/articleView?id=ind.comms_cardinality_of_child_products_in_a_bundle.htm&release=264.0.0&type=5 "For each child item in a bundle, there is a minimum and a maximum quantity, as well as the default quantity. When creating a bundle, a product administrator sets up these cardinality values.").