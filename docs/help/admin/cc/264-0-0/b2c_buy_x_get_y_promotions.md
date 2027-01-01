---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c55da72c8893f61d530fb8dda82c4c33524642613d33c962fcedf1051db30698
title: Buy X/Get Y Promotions in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_buy_x_get_y_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_buy_x_get_y_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 692675f597b4d4117194d712a5fda50e950bfba2b122c262b504f3d5216bd8fa
description: Buy X/Get Y promotions among the most standard promotion types.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Buy X/Get Y Promotions in B2C Commerce

Buy X/Get Y promotions among the most standard promotion types.

In a Buy X/Get Y promotion, qualifying products aren't eligible for the discount. If the same products are eligible as both qualifying and conditional products, the most expensive products satisfy the condition and the next product of equal or lesser value receives the discount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note For class-exclusive Buy X/Get Y product promotions, the discounted and the qualifying products can't receive further discounts.

To control the discount application, use site preferences. Determine which products receive the discount and whether eligible products can have a higher value than the qualifying product.

## Tiered Buy X / Get Y Promotions

To create tiers for a Buy X/Get Y promotion, the promotion requires the exact number of discounted products to apply. The total cart quantity is used to calculate discount eligibility. For example, a shopper has four items in their cart, three of which qualify for a Buy 3/Get 2 free discount. The remaining product isn't sufficient to qualify for the discount because the discount requires two free products.

If a shopper has multiple products in their cart that qualify for a Buy X/Get Y discount, B2C Commerce considers the highest quantity Buy X/Get Y promotion on eligible product groups first. When the highest Buy X/Get Y promotion applies first, it maximizes the value for the shopper, without awarding extra Buy X/Get Y discounts.

If the cart quantity is eligible for more than one Buy X/Get Y tiered promotion threshold, B2C Commerce only applies the most advantageous promotion. For example, a shopper's cart contains six products. The cart applies the Buy 3/Get 2 free promotion and not the Buy 2/Get 1 free promotion because the first is a better deal for the shopper.

The products that are considered for one Buy X/Get Y promotion can't be considered for another Buy X/Get Y promotion in the same cart within the same tier. However, they can be considered for other promotions, including another Buy X/Get Y. For example, a cart contains four products. B2C Commerce applies the Buy 2/Get 1 free promotion to the fourth product, after applying the Buy 3/Get 2 free promotion to the first three products.

## Example

There are two promotions for the same product: Buy 3/Get 2 free and Buy 2/Get 2 free. A cart contains four products. The best discount is Buy 2/Get 2 free, because it results in four free products (applied twice). Buy 3/Get 2 Free only results in two free products.

The results depend on the value of the setting: Promotion requires the exact number of discounted products to apply.

When the setting is enabled, the second discount doesn't apply because the discount requires three qualifying products and two free products.