---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69b7fa50adae96f52b82b8a0e0e18cb606ac44edd5f4f8e6910abbe506ebe8ce
title: Child Line Items in the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_child_line_items_in_the_cart_in_lwc_177085.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_child_line_items_in_the_cart_in_lwc_177085.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff9c292192a7b6de62baf8b2028577956665fafb3d4b66d6057669161ffee1ec
description: In Industries CPQ in LWC, you can expand the Cart's items to see their child items. You can remove, configure, and price adjust line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Child Line Items in the Cart in LWC

In Industries CPQ in LWC, you can expand the Cart's items to see their child items. You can remove, configure, and price adjust line items.

Click the arrow to the left of an item name to expand it and see its child items.

![Expand arrow for a product bundle in the Cart with an internet product example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_item_expand.png)

On the right of a cart item, click the **Actions** button ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) to reveal actions:

- [Adjust Price](https://help.salesforce.com/s/articleView?id=ind.comms_manually_adjust_a_price_in_the_cart_in_lwc.htm&release=264.0.0&type=5 "You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.") — Apply adjustments to both one-time and recurring pricing for a line item.
- **Clone** — Duplicate a line item and add to the Cart, including all configurations. Manual price adjustments aren't duplicated for the clone.
- [Configure a Product from the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_product_from_the_cart_in_lwc_177037.htm&release=264.0.0&type=5 "You can configure a product in the Industries CPQ Cart. Though you can configure products before adding them to the Cart, you can configure them in the Cart. For example, you added a promotion before adding the products, or the product's original configuration requires an update.") — Configure a product or line item after it's in the Cart.
- [Delete a Line Item From the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_delete_a_line_item_from_the_cart_in_lwc_177126.htm&release=264.0.0&type=5 "Delete line items from the Cart in LWC. You can remove products from the Cart without having to detach the promotions applied to these products first in Spring '22 and later. Promotions’ eligibility is evaluated after the product is removed. The promotion is removed or kept based on the evaluation results.") — Remove a line item or product from the Cart.

## Cardinality: Minimum and Maximum Quantities

Most order line items have a minimum and maximum value allowed, which the Cart in Industries CPQ enforces in the **Quantity** field for each line item. In the Industries EPC database, the product data model defines the cardinality of product child items, which are displayed as order line items in the Cart. Cardinality is like a rule that ensures you specify the right quantities in the cart: not too many and not too few.

For example, a business account can be allowed to purchase up to two Complete TV products, with the purchase of the product optional. In this case, the underlying EPC data model defines the following cardinality for the Complete TV product:

- Minimum: 0
- Maximum: 2

With this cardinality defined, if you try to specify a quantity of 3, the cart notifies you that you can only add up to 2 Complete TV products.

See [Cardinality of Child Products in a Bundle](https://help.salesforce.com/s/articleView?id=ind.comms_cardinality_of_child_products_in_a_bundle.htm&release=264.0.0&type=5 "For each child item in a bundle, there is a minimum and a maximum quantity, as well as the default quantity. When creating a bundle, a product administrator sets up these cardinality values.").