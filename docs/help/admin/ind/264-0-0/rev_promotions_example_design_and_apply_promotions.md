---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5baa6cb5844c18f94e2243000edce3d21765e8ff45dfcaa2377ed4a25ada4ab
title: "Example: Design and Apply Promotions"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_example_design_and_apply_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_example_design_and_apply_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9aa7d4284920345b2f0f3c9d5abf40c910d59d42c6cb6d3314ef7e3707d40a9
description: Follow a pricing designer and a sales rep at Ursa Major Solar through a complete promotions scenario. First, the pricing designer plans and creates promotions. Then, the sales rep applies eligible promotions to a customer quote and reviews the discounts in the price waterfall.
products:
  - Revenue Cloud
release: "264"
---
# Example: Design and Apply Promotions

Follow a pricing designer and a sales rep at Ursa Major Solar through a complete promotions scenario. First, the pricing designer plans and creates promotions. Then, the sales rep applies eligible promotions to a customer quote and reviews the discounts in the price waterfall.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Plan the Promotions

Priya, a pricing designer at Ursa Major Solar, wants to run a campaign that rewards longer subscription commitments and encourages bundle purchases. She maps her goals to promotion scope and method:

- A percentage discount on a simple product that rewards yearly commitments: 10% off the Support product sold Monthly, and 20% off Support sold Yearly.
- An amount discount on a whole category: $500 off Training category products sold Yearly, and $40 off Training sold Monthly.
- A bundle discount: 10% off the Laptop Pro Bundle root product, a $10 discount on Accessory category products bought as part of the bundle, and 10% off the Antivirus product sold Yearly.

Because more than one promotion can apply to the same line, Priya sets the evaluation method to Stacked so each eligible discount calculates independently and then aggregates.

## Create the Promotions

Priya creates each promotion from Promotions & Offers, using the Get Discount + Rewards on X (Based on Selling Model) template. She makes the Support and Training promotions automatic, so eligible lines get the discount with no rep action. She makes the Laptop Pro Bundle promotion manual with a coupon code, so reps apply it only for qualifying deals. She sets a priority and rule name for each, reviews the details, and activates the promotions.

## Apply the Promotions to a Quote

Marcus, a sales rep at Ursa Major Solar, builds a quote for Northern Trail Outfitters.

- Marcus opens Browse Catalogs and sees the eligible promotions for each product and category.
- He adds the Support product with the Yearly selling model. Revenue Cloud applies the automatic 20% discount.
- He adds Training category products sold Yearly, and Revenue Cloud applies the automatic $500 discount.
- He adds the Laptop Pro Bundle, opens the product configurator, and applies the bundle promotion with its coupon code.
- To confirm the pricing, Marcus hovers over the net unit price of each line to view the price waterfall, which shows how each promotion changed the price.

Northern Trail Outfitters reviews the quote, sees the layered discounts clearly, and approves it. Marcus creates an order from the quote and activates it. Revenue Cloud creates an Asset Action Source Price Adjustment record for each applied promotion, so the discounts are tracked on the resulting assets.