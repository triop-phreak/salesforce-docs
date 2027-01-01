---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eaf3cb010ee4489a7d31c3bc35882d3dff0b4850ca8628dc9eca43e751b3c0b
title: Product Shipping Discounts in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_shipping_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_shipping_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4c9a1bc4f43db20984c56be8890841364087351eff9558a3293e3b5a44fd7bb
description: "Create and apply two types of product shipping discounts: free shipping and fixed-price shipping."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Shipping Discounts in B2C Commerce

Create and apply two types of product shipping discounts: free shipping and fixed-price shipping.

In a free shipping discount, shoppers pay a fixed shipping price. In a fixed-price shipping discount, shoppers pay a fixed shipping cost for each eligible product. For example, a shopper has three products in a cart eligible for a $0.99 fixed-price shipping promotion. The total promotional shipping cost for the three products is $2.97.

If you use customized shipping logic, this feature might not be useful. In B2C Commerce, [product specific shipping costs](https://help.salesforce.com/s/articleView?id=cc.b2c_shipping_promotions.htm&release=264.0.0&type=5 "Shipping promotions discount an order's shipping charges. A shipping promotion usually applies to every shipment in an order, unless you specify a maximum application for the promotion.") (fixed or surcharge) are optional. If products have this extra cost, you can configure this discount type.

Apply product shipping discounts to Without qualifying product, With number (quantity) of qualifying products, and With amount (value) of qualifying products. They can't apply to a Buy X/Get Y or Buy X for Total promotion.

Product shipping discounts share some similarities with other product discounts. You can define tiers, where a product discount with at least one free or fixed-price shipping discount is considered a product shipping promotion.

You can control product shipping discounts (see Promotion Compatibility Rules) and associate them with purchase conditions, such as value or quantity of products. Combine product shipping discounts with other product discounts, such as 10% off product price.

Product shipping discounts also have some differences from other product discounts. Always associate a product shipping discount with one or more shipping methods. If a product isn't using the associated shipping method, it doesn't qualify. A promotion with shipping discount tiers can have a shipping method list of all applicable methods.

A product line item that qualifies for a product shipping promotion can't count towards the merchandise total for a With Amount of Shipment Merchandise Total shipping promotion. For example, you offer the promotion Free Shipping on Winter Coats, with a maximum application of one. You also offer the shipping promotion $0.99 Shipping for Orders about $300. The shopper adds two $200 dollar coats to their cart. One of the coats qualifies for first promotion, free shipping, but can't count towards the merchandise total for the second shipping promotion. Therefore, the $0.99 shipping promotion doesn't apply.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If a product line item with a quantity greater than one has a product shipping discount applying to a subset of the items on the line, only the targeted items are excluded from the merchandise total.

A product shipping discount overrides all product shipping costs, including fixed-price and surcharge shipping costs.

  
| Discounted product type | Shipping discount | How the discount appears in the cart |
| --- | --- | --- |
| With product-specific shipping costs | Negative price adjustment. | ($5.00) |
| Without product-specific shipping costs | Positive price adjustment | $5.00 |

In both cases, the product is excluded from the merchandise total for shipment-level shipping cost lookup.

## Applying a Product Shipping Discount

Product shipping discounts are product promotions, not shipping promotions. They’re compatible with other product discounts and applied before shipping costs are calculated. Product shipping discounts can't be stacked, so only one product shipping discount, the highest ranking discount, can apply to a single product line item.

For a promotion with a maximum application, B2C Commerce determines which qualifying products in the cart are selected for discounts. First it prioritizes all qualifying products. For non-shipping product promotions, products with the highest cost, after product discounts, are selected before products with lower costs. This provides the highest possible savings to the shopper. There isn't a simple order for product shipping discounts because products can have an [individual shipping cost.](https://help.salesforce.com/s/articleView?id=cc.b2c_shipping_promotions.htm&release=264.0.0&type=5 "Shipping promotions discount an order's shipping charges. A shipping promotion usually applies to every shipment in an order, unless you specify a maximum application for the promotion.") However, the following rules provide the best value to shopper:

1. Items without previous product shipping discounts are selected before items with previous product shipping discounts.
2. If both items have previous product shipping discounts, the item with the higher product shipping cost, after previous discounts, is selected first.
3. If neither item has previous product shipping discounts, the item with the higher product cost is selected first.
4. If there's a tie after rules 1–3, products with a lower position in the basket are selected before products with higher positions.
5. If there’s still a tie, items appear on the same product line item. Items with lower item numbers are selected before items with high item numbers.

## Example

You run five promotions.

- Free shipping on kid's footwear
- $1.00 shipping on women's apparel
- $0.50 surcharge on imported jeans
- $2.00 shipping on handbag with a maximum application of 1
- $0.99 shipping promotion on orders above $180

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Standard shipping costs = 10% of merchandise total

Shopper's cart:

     
| Product | # | Product price | Product shipping discount | Product-specific shipping cost | Totals |
| --- | --- | --- | --- | --- | --- |
| Red kids flip flops | 1 | $10.00 | Free |   | $10.00 |
| Misses floral dress | 1 | $20.00 | $1.00 |   | $21.00 |
| Children’s black jeans | 1 | $30.00 | ($1.00) | $0.50 | $29.50 |
| Leather handbag | 2 | $70.00 | $1.00 |   | $141.00 |
|   |   | 200.00 |   |   | $201.50 |
| Merchandise total |   |   |   |   | $200.00 |
| Merchandise total for shipping cost |   |   |   |   | $70.00 |
| Shipment shipping cost |   |   |   |   | $7.00 |
| Total shipping cost |   |   |   |   | $8.50 |

The $0.99 shipping promotion doesn't apply because the merchandise total is < $180.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Spread products across multiple shipments as long as all products are assigned to an appropriate shipping method. However, order shipping discounts apply per shipment.