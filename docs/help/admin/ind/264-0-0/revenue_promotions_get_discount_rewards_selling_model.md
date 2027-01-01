---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea924c600b35a890cab41f8fbadd76b78aab534f34856202f960fe816ea1b4eb
title: Examples of Promotions Based on Selling Models (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_get_discount_rewards_selling_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_get_discount_rewards_selling_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea257af87c03041e26c0f1385dd13f15ca48a601bf12e2b5a2b92923f501cd8
description: Use the Get Discount + Rewards on X (Based on Selling Model) template to offer amount or percentage discounts on products and categories based on a product selling model. When users apply a promotion to a subscription-based product, Revenue Cloud applies discounts to the entire subscription term.
products:
  - Revenue Cloud
release: "264"
---
# Examples of Promotions Based on Selling Models (Beta)

Use the Get Discount + Rewards on X (Based on Selling Model) template to offer amount or percentage discounts on products and categories based on a product selling model. When users apply a promotion to a subscription-based product, Revenue Cloud applies discounts to the entire subscription term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> with the Global Promotions Management Basic Add On license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Global Promotions Management Basic Add On license is available for an additional cost.</td></tr></tbody></table>

## Discounts on a Simple Product

Offer a 10% discount on the Support product with the Monthly selling model, and 20% with the Yearly model.

![The What Customers Get section, showing promotion setup for a simple product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/revenue_promotions_simpleproductdiscount.png)

## Discounts on All Products in a Category

Customers get a $500 discount on Training category products with the Yearly selling model, and a $40 discount with the Monthly model.

![The What Customers Get section, showing promotion setup for a category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/revenue_promotions_categorydiscounts.png)

## Discounts on Root and Child Products in a Bundle

Customers get a 10% discount on the root product, Laptop Pro Bundle. On Accessory category products with the One Time selling model that they buy as a part of the bundle, they get a $10 discount. On the Antivirus product with the Yearly selling model, they get a 10% discount.

![The What Customers Get section, showing promotion setup for a bundled product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/revenue_promotions_bundledproductdiscount.png)