---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3756f6864c8675c09fd9cedb0a1ca10a7051907aef644c542ba075035998ad2
title: Globally Excluded Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_globally_excluded_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_globally_excluded_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62505826c1e0fab46357123696860fe25c47219512ecda936737cc72305d5f9d
description: Globally exclude B2C Commerce products from all promotions, without configuring excluded products for every promotion. To qualify globally excluded products for a specific promotion, set the Disable Global Excluded Product flag. Global exclusions are enabled by default for new promotions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Globally Excluded Products

Globally exclude B2C Commerce products from all promotions, without configuring excluded products for every promotion. To qualify globally excluded products for a specific promotion, set the Disable Global Excluded Product flag. Global exclusions are enabled by default for new promotions.

For example, you globally excluded Product-1. A shopper has the following in their cart:

  
| SKU | Quantity | Price |
| --- | --- | --- |
| Product-1 | 1 | $10 |
| Product-2 | 1 | $50 |
| Product-3 | 1 | $40 |

You configured the product promotion, Get 10% on any product.

- When the Disable Global Excluded Products flag is off, this promotion applies to Product-2 and Product-3, but not Product-1.
- When the Disable Global Excluded Products is active, this promotion applies to all products in the cart.

Keep in mind, when global exclusions are enabled:

- Products that match the global product exclusions rule can't be a qualifying or discounted product for a product promotion.
- B2C Commerce excludes products that match the global product exclusions rule from order promotions.
- Though you can't exclude products from shipment-level shipping promotions, a product-level shipping promotion is a product promotion, so a global rule can apply.

Merchandise Total

Product exclusions, whether global or individual, don't count toward the merchandise total used to trigger a promotion. For example, with the following promotion, Spend $100 and get a 10% discount on qualifying products, excluded products aren't counted.

 
| SKU | Price |
| --- | --- |
| Product-1 | $50 |
| Product-2 (excluded) | $10 |
| Product-3 | $40 |

The shopper doesn't receive the promotion because the total isn't $100 or more with the $10 excluded.

Globally excluded products don't contribute to the merchandise total for shipping promotions based on amount of qualifying products. They also don’t count toward promotions based on number of qualifying products.

Examples

 
| If you want... | Open the global product exclusion rule and... |
| --- | --- |
| To exclude products of brand NoRebates from all promotions | Define a condition 'brand equals NoRebates' |
| To use a product flag FixPrice to indicate whether a product is excluded from all promotions | Define a condition 'custom.FixPrice is true' |
| To exclude a list of 50 SKUs that never have any discounts | Paste the 50 SKUs into the Product ID value field |