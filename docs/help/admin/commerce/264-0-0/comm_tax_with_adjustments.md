---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b1d737b177042d95f798ba1cd5eb8b692e99fc5b2a45f238f7b03e5f31c82f1
title: Taxing and Promotion Adjustments with the Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_tax_with_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_tax_with_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cba1d06653378ae3a05b2d5ee7c2ed1a6eb66f1320f28ad41509e9ee8465a56
description: Items that are part of a promotion or tier adjustment in a B2B store configured with the manual Salesforce tax solution are taxed after the promotion amount is subtracted from the product price. The tax is calculated on the adjusted amount.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Taxing and Promotion Adjustments with the Manual Salesforce Tax Solution

Items that are part of a promotion or tier adjustment in a B2B store configured with the manual Salesforce tax solution are taxed after the promotion amount is subtracted from the product price. The tax is calculated on the adjusted amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To calculate the gross tax, use this formula: `(grossPrice) * taxRate/(1+taxRate)`.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

A cart contains three products, but 12 items in total.

- Product1: One item with a unit price of $110. The tax rate is 10%. There’s a 20% off promotion for this item.
- Product2: One item with a unit price of $120. The tax rate is 20%. There’s a 20% off promotion and a $12 off coupon promotion for this item.
- Product3: Ten items with a regular unit price of $99. The tiered promotion price is $88 each when you order 10 or more. The tax rate is 10%.

The total tax is $102.

- Product1: (110-22)\*.10/(1+0.10) = $8 tax
- Product2: (120-24-12)\*.20/1+.20) = $14 tax
- Product3: (10\*88)\*.10/(1+0.10) = $80 tax