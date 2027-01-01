---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46b6b554a51da20985052a3d2755903ca77e61503fca8cad547ccee04a8a7114
title: Use Pricing Elements in Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70e9ba021d578144892b58446bc5071c28b60ea1b53aeb190765651191a4136f
description: Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how prices are calculated and applied in Revenue Cloud .
products:
  - Revenue Cloud
release: "264"
---
# Use Pricing Elements in Pricing Procedures

Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how prices are calculated and applied in Revenue Cloud .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

When a pricing procedure is executed, most elements query relevant decision tables based on input parameters to retrieve pricing rules and values. Other elements rely on formulaic calculations, or assist with mapping relevant context tags within a procedure.

Pricing elements enable comprehensive and flexible pricing strategies. They ensure accurate pricing of products, whether in their simple form, using attributes as pricing parameters, or as complex product bundles. Furthermore, these elements facilitate the design of various product selling models, such as one-time sales or subscriptions. They also utilize price adjustment schedules to automatically adjust prices based on your unique pricing strategies, helping sales representatives offer their customers the best price for their products.

- **[Map Context Tags](https://help.salesforce.com/s/articleView?id=ind.pricing_map_context_tags_in_pricing_procedures.htm&release=264.0.0&type=5)**  
    Simplify context tag mapping by using pricing elements to streamline variable mapping, ensuring accurate and straightforward pricing configurations.
- **[Fetch the List Price of a Product](https://help.salesforce.com/s/articleView?id=ind.pricing_add_list_price_element.htm&release=264.0.0&type=5)**  
    To get the base price of a product for pricing procedure execution, use the List Price element. The list price serves as a starting point for calculating the final price before applying any discounts or adjustments.
- **[Volume and Tier Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_volume_discount_element.htm&release=264.0.0&type=5)**  
    To calculate the price of a product based on discounts configured according to the quantities purchased, use the Volume Discount or the Tier Discount element.
- **[Manually Discount Product Prices](https://help.salesforce.com/s/articleView?id=ind.pricing_add_manual_discount_element.htm&release=264.0.0&type=5)**  
    Manual discounts, also known as discretionary discounts, can be applied to products to provide additional price reductions.
- **[Attribute-Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_attribute_based_price_element.htm&release=264.0.0&type=5)**  
    To calculate a product's price based on its associated attributes, use the Attribute-Based Price element.
- **[Bundle-Based Price](https://help.salesforce.com/s/articleView?id=ind.pricing_add_bundle_based_price_element.htm&release=264.0.0&type=5)**  
    Define and manage bundle-based discounts for a group of products that are sold as a unit.
- **[Manage Pricing Using Proration and Subscription Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_subscription_pricing_proration.htm&release=264.0.0&type=5)**  
    Use the Proration and Subscription elements in Salesforce Pricing to apply time-based pricing when a customer starts, cancels, or changes a subscription mid-cycle. These elements ensure customers are charged only for the time they ‌use your product or service.
- **[Dynamic Pricing With Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_price_adjustment_matrix_element.htm&release=264.0.0&type=5)**  
    Determine custom discounts and adjustments that go beyond the predefined options provided by Salesforce Pricing using Price Adjustment Matrix element.
- **[Build Pricing Rules with Formula-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_formula_based_pricing.htm&release=264.0.0&type=5)**  
    Perform functions and mathematical calculations to generate the price of a product. Solve complex pricing scenarios by defining multiple formulas within a single Formula-Based Pricing element.
- **[List Group and List Operation](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&release=264.0.0&type=5)**  
    Efficiently process lists of data and implement complex pricing logic and calculations by enabling filtering, value lookups, and various computations on line items.
- **[Map Context Tag Data Using Assignment Element](https://help.salesforce.com/s/articleView?id=ind.pricing_assignment.htm&release=264.0.0&type=5)**  
    Dynamically set or change the values of pricing variables by mapping data between context tags or from a variable directly into a context tag.
- **[Calculate Aggregate Prices for Products](https://help.salesforce.com/s/articleView?id=ind.pricing_add_aggregate_price_element.htm&release=264.0.0&type=5)**  
    Determine the aggregate prices of a group of products by defining aggregation at multiple line item layers and ensuring pricing is calculated at the configured levels.
- **[Apply Price Rounding Values](https://help.salesforce.com/s/articleView?id=ind.pricing_rounding_values.htm&release=264.0.0&type=5)**  
    Precisely calculate the price of your product using Rounding Values in your pricing procedure to ensure accurate pricing amounts.
- **[Track Price Ranges for Products](https://help.salesforce.com/s/articleView?id=ind.pricing_price_tracking.htm&release=264.0.0&type=5)**  
    Ensure transparent pricing policies and comply with regional directives by tracking a product's minimum and maximum prices over time using the Price Tracking element.
- **[Stop Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_stop_pricing.htm&release=264.0.0&type=5)**  
    Use the Stop Pricing element to stop the execution of the pricing procedure for a particular line item. This element acts as a conditional flow control mechanism. With it, you can create pricing logic where certain conditions trigger an early exit from the pricing procedure.
- **[Price Propagation](https://help.salesforce.com/s/articleView?id=ind.pricing_price_propagation.htm&release=264.0.0&type=5)**  
    Enable complex, hierarchical pricing logic by propagating values across different levels of a transaction from line items to groups and back. Use the Price Propagation element to perform sequential calculations and roll up totals from children to parents.