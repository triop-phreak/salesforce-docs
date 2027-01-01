---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397496922b9489a2a848b81392df652bb8208a22b2b5b7a3d525a32b6db8d6de
title: Volume and Tier Based Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_volume_discount_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_volume_discount_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492171554baab3c0080f5e486465651daca97bb47cf0036ff0ff91b0152bb53c
description: To calculate the price of a product based on discounts configured according to the quantities purchased, use the Volume Discount or the Tier Discount element.
products:
  - Revenue Cloud
release: "264"
---
# Volume and Tier Based Discounts

To calculate the price of a product based on discounts configured according to the quantities purchased, use the Volume Discount or the Tier Discount element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- **[Understand the Difference Between Volume and Tier Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_tier_discount_element.htm&release=264.0.0&type=5)**  
    Distinguishing between volume and tiered discounts is crucial for applying the most effective pricing strategies to your products. Both methods allow you to offer discounts based on quantity purchased, often within specified date ranges, and can be integrated into your pricing engine.
- **[Create Price Adjustment Tiers for Volume Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_tiers_volume_discounts.htm&release=264.0.0&type=5)**  
    Set up pricing rules that automatically adjust prices and offer discounts based on the quantities purchased by creating price adjustment tier records. You can use them to implement various strategies, including both volume or tiered discounts. This adjustment type enables you to define a product's price based on the number of items being sold.
- **[Cumulative Pricing Using Volume or Tier Discount Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_cumulative_discounts_for_volume_and_tier.htm&release=264.0.0&type=5)**  
    Customers can apply volume or tier-based discounts to a line item based on aggregated product quantities, whether from past purchases (asset quantity) or multiple line items within the same quote or order.
- **[Calculate Volume or Tiered Discounts with Cumulative Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm&release=264.0.0&type=5)**  
    Determine the discount of a product based on the quantity purchased. Automatically calculate discounts on volume and tier-based quantities, including discounts from past orders.