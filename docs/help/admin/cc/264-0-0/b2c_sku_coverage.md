---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d096bd5ab5e8cc5ed5f34df11c61e467cbda5024b33450c4f595b4d6876ae9
title: SKU Coverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sku_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sku_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a0e7bbb1a3e6b20294b998680acbb3530bec902367e3c4ae3a5719df64aee0d
description: SKU Coverage is the normalized ratio between the total number and the number of available variations of a B2C Commerce base product. SKU Coverage is the same for all sites that share an Inventory list, so it's a site-specific value.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SKU Coverage

SKU Coverage is the normalized ratio between the total number and the number of available variations of a B2C Commerce base product. SKU Coverage is the same for all sites that share an Inventory list, so it's a site-specific value.

SKU Coverage:

- Is a ratio value from 0.0 through 1.0
- Salesforce B2C Commerce computes this value in real time
- Can’t be imported or exported
- Isn’t staged, so its value is specific to an instance

## Standard Product

- If product is in stock, SKUCoverage = 1.0
- If product isn't in stock, SKUCoverage = 0.0

## Base Product

The SKU coverage for a base product is equal to the average of all the represented product variations. SKU coverage is affected by turnover, so if the Available to Sell (ATS) calculation of a simple product is 100 and turnover is 10, skuCoverage = 0.9

`SKUCoverage(mp) = SUM(SKUCoverage(vpX)) / X`

Where:

- _mp_ is a base product
- _vpX_ are online variations of the base product
- _X_ is the number of online variation products

Example 1: All Products in Stock

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">X-Small</td><td class="slds-cell-wrap" style="vertical-align:top;">Small</td><td class="slds-cell-wrap" style="vertical-align:top;">Medium</td><td class="slds-cell-wrap" style="vertical-align:top;">Large</td><td class="slds-cell-wrap" style="vertical-align:top;">X-Large</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">black sweatshirt</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">gray sweatshirt</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td></tr></tbody></table>

In this case, there are 10 variation products. To calculate SKUCoverage, divide the number of variation products that 's available to sell online (10) by the total number of variation products (10): 10/10=1.0

Example 2: Not All Products in Stock

Variation products

InStock: true

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">X-Small</td><td class="slds-cell-wrap" style="vertical-align:top;">Small</td><td class="slds-cell-wrap" style="vertical-align:top;">Medium</td><td class="slds-cell-wrap" style="vertical-align:top;">Large</td><td class="slds-cell-wrap" style="vertical-align:top;">X-Large</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">black sweatshirt</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">sold out online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">sold out online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">gray sweatshirt</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">sold out online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td><td class="slds-cell-wrap" style="vertical-align:top;">orderable online</td></tr></tbody></table>

In this case, there are 10 variation products. To calculate SKUCoverage, divide the number of variation products that 's available to sell online (7) by the total number of variation products (10): 7/10-.7

## Product Bundle

- If any bundled products are out of stock, SKUCoverage = 0.0
- If all bundled products are in stock, SKUCoverage = 1.0

Example 1: Not All Products in Stock

Products in bundle

Product 1 - InStock: true

Product 2 - InStock: false

Product Bundle SKUCoverage: 0.0

Example 2: All Products in Stock

Products in bundle

Product 1 - InStock: true

Product 2 - InStock: true

Product Bundle SKUCoverage: 1.0

## Product Set

The SKU coverage for a product set is the ratio of orderable SKUs in the product set over the total number of online SKUs in the product set.

Product Set Example:

    
| Product Set | Type | SKU | Orderable | Online |
| --- | --- | --- | --- | --- |
| Set Product 1 | Variation |   |   |   |
|   |   | SKU-1 | 1 | TRUE |
|   |   | SKU-2 | 0 | FALSE |
|   |   | SKU-3 | 1 | TRUE |
| Set Product 2 | Variation |   |   |   |
|   |   | SKU-4 | 0 | TRUE |
|   |   | SKU-5 | 0 | TRUE |
|   |   | SKU-6 | 1 | TRUE |
| Set Product 2 | Standard | SKU-7 | 1 | TRUE |

Total number of online SKUs in product set: 6

Number of orderable SKUs in the product set: 4

SKUCoverage of product set: 4/6 = 0.66