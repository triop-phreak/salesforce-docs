---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c17b51d33855e8fc1610f69350aa0e47f5476a4fee0bed92923ecea840105c78
title: Explore Price Adjustment Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_price_adjustment_schedules_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_schedules_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e5f49761fe9f51d55ea0996b10aa767633ed4bd39019d300d955f60d5207a0
description: Implement dynamic pricing strategies by automating price calculations and adjustments based on various factors like quantity or product attributes. Build flexible pricing models that optimize revenue and adapt to specific market conditions or customer needs.
products:
  - Revenue Cloud
release: "264"
---
# Explore Price Adjustment Schedules

Implement dynamic pricing strategies by automating price calculations and adjustments based on various factors like quantity or product attributes. Build flexible pricing models that optimize revenue and adapt to specific market conditions or customer needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Price Adjustment Schedules are a key feature within Salesforce Pricing, designed to facilitate dynamic pricing models. They move beyond static, fixed pricing by allowing for the automatic calculation and adjustment of prices based on various criteria. This enables businesses to implement flexible pricing strategies tailored to specific conditions.

For instance, you can set up tiered pricing based on the quantity purchased, apply adjustments based on specific features or characteristics of a product, or define special pricing for combined products within a bundle. Ultimately, Price Adjustment Schedules help determine the final price of a product or service by applying relevant discounts, overrides, or other adjustments under specified conditions.

There are three types of price adjustment schedules.

- [Price Adjustment Tiers](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_tiers_volume_discounts.htm&language=en_US): Use this adjustment to define a product’s price based on the number of items being sold.
- [Attribute Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&language=en_US): Use this adjustment to define a product’s price based on its attributes or the configuration of a product.
- [Bundle Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_create_bundle_based_adjustments.htm&language=en_US): Use this adjustment to define a product’s price when it's being sold as a bundle or a combination of different products.

- **[Create and Manage Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&release=264.0.0&type=5)**  
    Define price adjustment schedules and set volume, attribute, or bundle-based discounts for your products.
- **[Pricing Adjustment Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_adjustment_batch_jobs.htm&release=264.0.0&type=5)**  
    Utilizing pricing adjustment batch jobs is key for efficient, accurate bulk pricing updates. You can initiate these operations directly from the Related List and List View components of Price Book Entry, Attribute Based Adjustment, Bundle Based Adjustment, and Price Adjustment Tier objects.