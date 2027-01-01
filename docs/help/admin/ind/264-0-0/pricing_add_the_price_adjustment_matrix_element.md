---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5264b6e6d660acf044c949680999c2b17b9cd12cb30c0685a68798706eb6789
title: Dynamic Pricing With Price Adjustment Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_the_price_adjustment_matrix_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_price_adjustment_matrix_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48fcc9e042414baede5cbc9e4f84042bf58c82484fcebb61ce68c26998c57a4d
description: Determine custom discounts and adjustments that go beyond the predefined options provided by Salesforce Pricing using Price Adjustment Matrix element.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Pricing With Price Adjustment Matrix

Determine custom discounts and adjustments that go beyond the predefined options provided by Salesforce Pricing using Price Adjustment Matrix element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Price Adjustment Matrix element helps businesses set dynamic prices. It goes beyond simple volume discounts, letting you create complex pricing rules for different sales situations. This can be done by creating custom decision tables that hold pricing criteria and adjustments with or without custom objects. This allows for contextual pricing, tailoring offers based on quote details, customer info, or product features, ensuring precise, scenario-based pricing.

Implementing this framework involves a few key steps.

- Create custom objects or use existing Salesforce objects to hold your price adjustment data.
- Define decision tables, setting criteria (like quantity or product attributes) and their adjustments (discounts or price overrides).
- Integrate these tables into your pricing procedure, linking them to relevant quote fields.
- Finally, when processing a quote, the quoting system uses this information to dynamically calculate and apply accurate price adjustments.

- **[Calculate Product Prices Using Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_product_prices_using_price_adjustment_matrix.htm&release=264.0.0&type=5)**  
    Let's look at a scenario where we want to apply custom percentage-based discounts using the Price Adjustment Matrix element.