---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc77e86c3d69e586b467fd8138feb0218a20fa7f21640c69d107266792a23707
title: Order Promotion Combinations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_order_combinations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_order_combinations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b5995ccda7fe805536edc4eeda403bdfbea2f4d044ba79114cc59c5335acbd
description: Order-level promotions provide discounts based on the order total.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Order Promotion Combinations

Order-level promotions provide discounts based on the order total.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Order Level Promotion Types   
| Promotion Qualifier | Promotion Discount | Example |
| --- | --- | --- |
| Amount of qualifying products | % off transaction | Buy $100 of product X, get 10% off entire transaction. |
| Amount of products from a qualifying category | % off transaction | Buy $100 of products from category Y, get 10% off entire transaction. |
| Amount of any product | % off transaction | Buy $100 of products from any category, get 10% off entire transaction. |
| Quantity of qualifying products | % off transaction | Buy 5 units of product X, get 10% off entire transaction. |
| Quantity of products from a qualifying category | % off transaction | Buy 5 products from category Y, get 10% off entire transaction. |
| None | % off transaction | Get 10% off entire transaction. |
| Amount of qualifying products | $ off transaction | Buy $100 of product X, get $10 off entire transaction. |
| Amount of products from a qualifying category | $ off transaction | Buy $100 of products from category Y, get $10 off entire transaction. |
| Amount of any product | $ off transaction | Buy $100 of products from any category, get $10 off entire transaction. |
| Quantity of qualifying products | $ off transaction | Buy 5 units of product X, get $50 off entire transaction. |
| Quantity of products from a qualifying category | $ off transaction | Buy 5 products from category Y, get $50 off entire transaction. |
| None | $ off transaction | Get $20 off entire transaction. |
| Amount of total order | % off transaction | Get 10% off transactions for orders greater than $100. |
| Amount of total order | $ off transaction | Get 100$ off transactions for orders greater than $1,000. |

#### See Also

- [Promotion Combinations](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_combination_intro.htm&release=264.0.0&type=5 "There are hundreds of ways to combine promotion levels, types, and qualifiers to craft the perfect promotion for your store’s needs.")