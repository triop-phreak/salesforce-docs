---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17ce3396bfadfa7d4ea302a0caf4fcb9f9381c0648da3e7d34f9864fdddc35e5
title: Prioritizing Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_prioritization.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_prioritization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d55ce3d8783f2ef232d12d07a45be9b8f7eff9cda9906b8d0fd89e7c0f04cac
description: When a cart is eligible for multiple promotions, your exclusivity and priority rules determine which promotions apply. Priority is first determined by exclusivity, which specifies whether a promotion can be combined with other promotions. Next, the promotion’s priority is based on its priority number, discount type, discount amount, and promotion ID.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Prioritizing Promotions

When a cart is eligible for multiple promotions, your exclusivity and priority rules determine which promotions apply. Priority is first determined by exclusivity, which specifies whether a promotion can be combined with other promotions. Next, the promotion’s priority is based on its priority number, discount type, discount amount, and promotion ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Exclusivity

You specify the exclusivity type when you create your promotion. A non-exclusive promotion can be combined with other promotions. The default exclusivity type is class. A promotion with class exclusivity can’t be combined with promotions of the same class. For example, you want one product promotion per product or one transaction promotion per order. A promotion with global exclusivity is the only promotion that can be applied to an entire order.

Exclusivity type is prioritized in this order.

1. Global exclusive product
2. Global exclusive order
3. Class exclusive product
4. Non-exclusive product
5. Class exclusive order
6. Non-exclusive order

Within each exclusivity type, promotions are prioritized in this order.

1. Priority number
2. Discount type
3. Discount amount
4. Alphabetically by ID

## Priority Number

A priority number is the best way to control how your store applies a promotion. You set the priority number when you create your promotion. The lower the number, the higher the priority.

Product and product category promotions are evaluated and applied first. Cart and order promotions are evaluated and applied after all product and product category promotions, even if they have a higher priority.

If priority numbers match, the store considers each promotion’s discount details.

![Flow chart shows the priority order when conditions match. If priority numbers match, the discount type is compared. If the priority numbers and discount types match, the discount amount is checked. If all three match, the Promotion ID is used.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_promotions_priority.png)

## Discount Type

When promotions have the same priority number, your store considers the discount type. Certain types of discounts are prioritized over others. Discounts are prioritized in this order.

1. Fixed price
2. Total fixed price
3. Fixed amount off
4. Percentage off

If a promotion has multiple discount targets, the highest priority discount type is used.

## Discount Amount

When promotions have the same priority number and discount type, your store prioritizes the discount that results in the highest savings for your customer. Discounts amounts are prioritized in this order.

1. Fixed price—Prioritizes the promotion with the lowest fixed price.
2. Total fixed price—Prioritizes the promotion with the lowest fixed price.
3. Fixed amount off—Prioritizes the promotion with the highest amount off.
4. Percentage off—Prioritizes the promotion with the highest percentage off.

If a promotion has multiple discount targets, the amount of the highest priority discount type is used.

## Promotion ID

When promotions have the same priority number, discount type, and discount amount, your store prioritizes the promotion by its alphanumeric ID. The promotion ID is part of the promotion record page’s URL, which looks like /Promotion/<ID>/view. The ID is the string of characters between “Promotion” and ”view.” The lower the number and the alphabetical order of the ID, the higher the priority. For instance, if you have two promotions with the IDs 0c8SG000000BKcvYAA and 0c8SG000000BKcvYAB, the promotion with the ID 0c8SG000000BKcvYAA is prioritized because AA comes before AB.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example A customer spends $125 on a pair of shoes and is eligible for two priority 1, product-level promotions.

- Promotion A deducts 10% off the price of the pair of shoes.
- Promotion B offers the shoes for a fixed price of $100.

The promotions have the same priority level, so the store considers the discount type. The customer receives Promotion B because a fixed price discount is prioritized over a percentage discount.