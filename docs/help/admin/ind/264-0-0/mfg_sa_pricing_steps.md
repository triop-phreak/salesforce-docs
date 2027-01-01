---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c111ceefc9c7cfc210abb2496ffcdce1f164ef65d75c8bb529eff83773f694d6
title: Pricing Features Setup for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_pricing_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_pricing_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4a7873a5b79dc17cbd5d6c1ac9bfe02467d8477cd35e6f2efb515c335152724
description: Set up Salesforce Pricing to help pricing designers manage pricing and discount rules for products in sales agreements. Pricing designers create price books, define price adjustment schedules, and build pricing procedures. Based on the pricing rules, key account managers can generate guidance prices for products in sales agreements.
products:
  - Manufacturing
release: "264"
---
# Pricing Features Setup for Sales Agreements

Set up Salesforce Pricing to help pricing designers manage pricing and discount rules for products in sales agreements. Pricing designers create price books, define price adjustment schedules, and build pricing procedures. Based on the pricing rules, key account managers can generate guidance prices for products in sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Set Up Salesforce Pricing

Enable the required features for Salesforce Pricing, and assign the required permissions.

Set up pricing recipes for Salesforce Pricing. A pricing recipe contains the decision tables and price adjustment matrices that store the data to calculate a product’s price. Use the preconfigured pricing recipe as is, modify it, or create a pricing recipe. Pricing designers can create price adjustment matrices in the pricing recipes. Price adjustment matrices help manufacturers set different discounts that can be applied to a product based on specific conditions, such as attributes and volume.

To keep all your pricing data up to date, sync the pricing data in all your decision tables.

To get reasons for each step of the price and discount calculation process, turn on Price Waterfall from the Salesforce Pricing Setup page in Setup.

See [Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US).

## Create Price Books

A price book stores the list prices of products. Pricing designers can differentiate price books by market segment or product usage. To define the primary list prices of all products, pricing designers must create standard price books. To define the custom list prices for different subsets of products by market or usage, pricing designers create custom price books. Create price book entries to define a product’s list price for a specific price book.

See [Cost Books and Price Books](https://help.salesforce.com/s/articleView?id=ind.pricing_price_books_salesforce_pricing.htm&language=en_US) .

## Define Price Adjustment Schedules

A price adjustment schedule outlines the adjustments to the prices of a sales agreement product based on the product’s attributes and quantity sold. Pricing designers create price adjustment schedules to categorize the various price adjustments and discounts. Create price adjustment schedules from the Price Management app.

To learn how to set up price adjustment schedules for sales agreements, [Create a Price Adjustment Schedule for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_price_adjustments.htm&release=264.0.0&type=5 "Price designers categorize the discounts or price adjustments for the guidance prices of products in sales agreements by creating price adjustment schedules. These schedules can be based on the volume or attributes of products in the sales agreements.").

## Create Pricing Procedures

A pricing procedure is a sequence of rules that determine the calculation of prices and incentives. Pricing designers build pricing procedures to determine how the guidance prices of products in a sales agreement are calculated. Use the Pricing Procedure Builder to create pricing procedures.

To learn how to set up pricing procedures for sales agreements, [Create a Pricing Procedure for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_pricing_procedure.htm&release=264.0.0&type=5 "Pricing designers can create pricing procedures that calculate the guidance prices of products with volume-based discounts, attribute-based discounts, manual discounts, or a combination of them all. Pricing procedures consist of pricing elements and resources. Pricing elements are logical, mathematical, or price calculation operations that act as steps in a pricing procedure. Resources are placeholders for values in pricing elements, and can be constants or variables. Pricing procedures call the appropriate lookup tables to perform pricing calculations.").

## Generate Rules-based Prices for Sales Agreement Products

Key account managers select a price book and a price adjustment schedule when they create a sales agreement. The list prices of the products in the sales agreement are fetched from the associated price book.

After key account managers select products to be added to the sales agreement, they can get the latest rules-based prices for the products. Pricing procedures determine the prices. Key account managers can specify the sales price and discount percentage as needed, and save their changes to add the products to the sales agreement.