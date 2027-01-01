---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be00fa54fd544c36a72a4363a86d2cd31c35d695031c9a422c27c09b2e548cb
title: With a Combination of Products Promotion in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_with_a_combination_of_products_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_with_a_combination_of_products_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8615a53c3d334495e4bfe1d05c94fe2ccad1eae86823e01e86551c84c7d5c15
description: Configure a Combination of Product discount for product, order, and shipping promotions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# With a Combination of Products Promotion in B2C Commerce

Configure a Combination of Product discount for product, order, and shipping promotions.

Use this promotion type when:

- Each product in the combination receives the same price or discount. For example, Buy X, Y, and Z and get each product for $1.99.
- The combination of products receives a specific price or discount as a group. For example, Buy X, Y, and Z for a total of $19.99.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you set a maximum application, the application limit applies to the number of combinations that can receive the discount. It doesn't limit how many individual products receive the discount.

## Examples

- Buy a pair of pants and a shirt and get a free belt.
- Buy one sport jacket, two dress shirts, and one belt and get a 50% discount on those items.
- Buy one dress or skirt and one scarf for over $100 and get free shipping via Super Saver Delivery.

## One Application for Order and Shipping Promotions

While you can specify a maximum application amount for this discount type, it applies only one time in the basket for order and shipping promotions.

For example, you run the promotion Buy an item from Brand-A and an item from Brand-B and get 20% off on all non-clearance items. The discount applies to both of the qualifying items. However, if the shopper buys two Brand-A items and two Brand-B items, they still only get 20% off. Clearance products are excluded from the discount.

If your promotion grants a bonus product discount, Salesforce B2C Commerce still only grants one bonus product if the shopper buys two products from each category. For example, a shipping promotion grants 50% off overnight shipping and requires one product from Category A and one from Category B. The promotion doesn't grant free overnight shipping (2 times a 50% discount) for a shopper with two products from each category in their basket.

## Limitations

Combination product promotions don't support the following:

- Promotions based on product amounts. For example, buy $25 worth of X and $25 worth of Y and get 10% off.
- Tiered discounts. For example, buy 1X and 1Y and get 15% off. Buy 2X and 2Y and get 20% off.
- Non-buy one get one (BOGO) product promotions with separate qualifying and discounted products. For example, Buy 1X and 1Y and get $100 off all Z.
- Buy X or Y processing. For example, buy 1X or 2Y and get 50% off Z.