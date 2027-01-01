---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 766970ea8dc39912e229525c48f609388cd276a3a4497095dffb0a300df823af
title: Product Promotion Combinations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_product_combinations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_product_combinations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff7f55fb754b2675edf7161f937c037c252a9b4823836430d0e97817a1602d30
description: Product-level promotions provide discounts based on the type, number, and amount of products in an order.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Promotion Combinations

Product-level promotions provide discounts based on the type, number, and amount of products in an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Product Promotions   
| Promotion Qualifier | Promotion Discount | Example |
| --- | --- | --- |
| Amount of qualifying products (qualifying products can be discounted) | % off items in a discounted category | Buy $100 of product X, get 10% off items from category Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | % off items in a discounted category | Buy $100 of products from category Y, get 10% off items from category Z. |
| Amount of any product | % off items in a discounted category | Buy $100 of any product, get 10% off products from category Y. |
| Amount of qualifying products (qualifying products can be discounted) | % off discounted items | Buy $100 of product X, get 10% off product Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | % off discounted items | Buy $100 of products from category Y, get 10% off product Y. |
| Amount of any product | % off discounted items | Buy $100 of any product, get 10% off product X. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed amount off items in a discounted category | Buy $100 of product X, get $10 off products from category Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed amount off items in a discounted category | Buy $100 of products from category Y, get $10 off products from category Z. |
| Amount of any product | Fixed amount off items in a discounted category | Buy $100 of any products, get $10 off products from category Y. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed amount off discounted items | Buy $100 of product X, get $10 off each unit of product Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed amount off discounted items | Buy $100 of products from category Y, get $10 off product X. |
| Amount of any product | Fixed amount off discounted items | Buy $100 of any product, get $10 off product X. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed amount off units of items in a discounted category | Buy $100 of product X, get $10 off each unit for products from category Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed amount off units of items in a discounted category | Buy $100 of products from category Y, get $10 off each unit for products from category Z. |
| Amount of any product | Fixed amount off units of items in a discounted category | Buy $100 of any product, get $10 off each unit from category Z. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed amount off units of a discounted item | Buy $100 of product X, get $10 off each unit of product Y. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed amount off units of a discounted item | Buy $100 of products from category Y, get $10 off each unit of product X. |
| Amount of any product | Fixed amount off units of a discounted item | Buy $100 of any product, get $10 off each unit of product X. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed price for items in a discounted category | Buy $100 of product X, get any product from category Y for $10 for up to 5 products. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed price for items in a discounted category | Buy $100 of products from category Y, get any product from category Y for $10 for up to five products. |
| Amount of any product | Fixed price for items in a discounted category | Buy $100 of any product, get any product from category Y for $10 for up to 5 products. |
| Amount of qualifying products (qualifying products can be discounted) | Fixed price for discounted items | Buy $100 of product X, get product Y for $10. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Fixed price for discounted items | Buy $100 of products from category Y, get product X for $10. |
| Amount of any product | Fixed price for discounted items | Buy $100 of any product, get product X for $10. |
| Amount of qualifying products (qualifying products can be discounted) | Total fixed price for items in a discounted category | Buy $100 of product X, get any three products from category A for $90. The discount is prorated over the three products. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Total fixed price for items in a discounted category | Buy $100 of products from category Y, get any three products from category A for $90. |
| Amount of any product | Total fixed price for items in a discounted category | Buy $100 of any product, get any three products from category A for $90. |
| Amount of qualifying products (qualifying products can be discounted) | Total fixed price of discounted items | Buy $100 of product X, get three of product Y for $30. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Total fixed price of discounted items | Buy $100 of products from category Y, get three of product Y for $30. |
| Amount of any product | Total fixed price of discounted items | Buy $100 of any product, get three of product Y for $30. |
| Amount of qualifying products (qualifying products can be discounted) | Bonus product | Buy $100 of product X, get a free bag. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Bonus product | Buy $100 of products from category Y, get a free t-shirt. |
| Amount of any product | Bonus product | Buy $100 of any product, get a free tie. |
| None | % off items in a discounted category | Get 10% off products from category Y. |
| None | % off discounted items | Get 10% off product X. |
| None | Fixed amount off items in a discounted category | Get $10 off products from category Y ($10 off the line item, not each unit). |
| None | Fixed amount off discounted items | Get $10 off product X. |
| None | Fixed amount off units of items in a discounted category | Get $10 off each unit from category Z. |
| None | Fixed amount off units of a discounted item | Get $10 off each unit of product X. |
| None | Fixed price for items in a discounted category | Get any product from category Y for $10 for up to five products. |
| None | Fixed price for discounted items | Get each unit of product X for $10. |
| None | Total fixed price for items in a discounted category | Get any three products from category A for $90. |
| None | Total fixed price of discounted items | Get three of product Y for $30. |
| Quantity of qualifying products (qualifying products can be discounted) | % off items in a discounted category | Buy five units of product X, get 10% off items from category Y. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | % off items in a discounted category | Buy five products from category Y, get 10% off items from category Z. |
| Quantity of qualifying products (qualifying products can be discounted) | % off discounted items | Buy five units of product X, get 10% off product Y. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | % off discounted items | Buy five products from category Y, get 10% off product Y. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed amount off items in a discounted category | Buy five units of product X, get $10 off products from category Y. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed amount off items in a discounted category | Buy five products from category Y, get $10 off products from category Y. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed amount off discounted items | Buy five units of product X, get $50 off product X. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed amount off discounted items | Buy five products from category Y, get $50 off product X. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed amount off units of items in a discounted category | Buy five units of product X, get $10 off each unit for products from category Y. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed amount off units of items in a discounted category | Buy five products from category Y, get $10 off each unit for products from category Z. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed amount off units of a discounted item | Buy five units of product X, get $10 off each $50 unit of product X. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed amount off units of a discounted item | Buy five products from category Y, get $10 off each 50$ unit. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed price for items in a discounted category | Buy five units of product X, get any product from category Y for $10 for up to five products. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed price for items in a discounted category | Buy five products from category Y, get any product from category Y for $10 for up to five products. |
| Quantity of qualifying products (qualifying products can be discounted) | Fixed price for discounted items | Buy five units of product X, get each unit for $10. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Fixed price for discounted items | Buy five products from category Y, get each unit for $10. |
| Quantity of qualifying products (qualifying products can be discounted) | Total fixed price for items in a discounted category | Buy five units of product X, get any three products from category A for $90. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Total fixed price for items in a discounted category | Buy five products from category Y, get any three products from category A for $90. |
| Quantity of qualifying products (qualifying products can be discounted) | Total fixed price of discounted items | Buy five units of product X, get three of product Y for $30. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Total fixed price of discounted items | Buy five products from category Y, get three of product Y for $30. |

Bonus Product Promotions   
| Promotion Qualifier | Promotion Discount | Example |
| --- | --- | --- |
| Amount of qualifying products (qualifying products can be discounted) | Bonus product | Buy $100 of product X, get a free bag. |
| Amount of products from a qualifying category (qualifying products can be discounted) | Bonus product | Buy $100 of products from category Y, get a free t-shirt. |
| Amount of any product | Bonus product | Buy $100 of any product, get a free tie. |
| Quantity of qualifying products (qualifying products can be discounted) | Bonus product | Buy five units of product X, get a free sample cleanser. |
| Quantity of products from a qualifying category (qualifying products can be discounted) | Bonus product | Buy five products from category Y, get a free hat. |
| Quantity of any product | Bonus product | Buy five units of any product, get a free tie. |

#### See Also

- [Promotion Combinations](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_combination_intro.htm&release=264.0.0&type=5 "There are hundreds of ways to combine promotion levels, types, and qualifiers to craft the perfect promotion for your store’s needs.")