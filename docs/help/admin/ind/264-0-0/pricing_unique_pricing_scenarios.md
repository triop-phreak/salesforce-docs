---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79dcfaa52f21576afc327cc31fb253fd0e4deb55ec5dd74bdb973f9c7779348
title: Unique Pricing Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_unique_pricing_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_unique_pricing_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 433ae8af31efa6b0a5b86b7eb251b49a4d7cb33aacfbb50f6d9b2724f7f283ff
description: Learn how complex pricing scenarios, from product interdependencies to honoring long-term customer agreements, impact sales efficiency and customer satisfaction. Discover how Salesforce Pricing provides the sophisticated capabilities needed to manage these unique challenges and drive revenue.
products:
  - Revenue Cloud
release: "264"
---
# Unique Pricing Scenarios

Learn how complex pricing scenarios, from product interdependencies to honoring long-term customer agreements, impact sales efficiency and customer satisfaction. Discover how Salesforce Pricing provides the sophisticated capabilities needed to manage these unique challenges and drive revenue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

When customers purchase a product, the price of dependent services or add-ons often changes based on the main item. This means sales reps must calculate prices manually, causing mistakes and slowing down sales. The inability to offer adaptive pricing options makes customers unhappy and costs organizations deals.

With Salesforce Pricing, you can track negotiated discounts and prices using contracts, derive one product's price from another, and distribute discounts programmatically.

- **[Discount Distribution Service](https://help.salesforce.com/s/articleView?id=ind.pricing_discount_spread_service.htm&release=264.0.0&type=5)**  
    Apply quote-level discounts across each line item ensuring consistent and accurate pricing using the Discount Distribution Service feature in Revenue Cloud.
- **[Implement Derived Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_derived_price.htm&release=264.0.0&type=5)**  
    To accurately calculate a product’s price from another pricing source, such as a product or an asset, or the overall quote value, use the Derived Price feature.
- **[Contract-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_contract_based_pricing.htm&release=264.0.0&type=5)**  
    Manage and apply contact-based pricing deals on previously negotiated pricing agreements defined in a contract.
- **[Establish Procedure Output Resolution](https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_output_resolution.htm&release=264.0.0&type=5)**  
    To select the definitive price for a product when pricing rules generate multiple outcomes, implement Procedure Output Resolution.
- **[Apply Policy-Driven Price Revisions](https://help.salesforce.com/s/articleView?id=ind.pricing_apply_policy_driven_price_revisions.htm&release=264.0.0&type=5)**  
    Apply policy-driven price changes to respond to market conditions, contract terms, or inflationary trends. Pricing designers can define revision policies, track Consumer Price Index (CPI) data, and enable uplifts at set intervals, optimize revenue, and maintain business performance.
- **[Promotion Execution Element](https://help.salesforce.com/s/articleView?id=ind.pricing_promotion_execution_element.htm&release=264.0.0&type=5)**  
    To apply promotions, add the Promotion Execution element to your pricing procedure. This element connects Global Promotions Management with Revenue Cloud, executing applicable promotions for your transaction line items.
- **[Pricing Action Parameters](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_action_parameters.htm&release=264.0.0&type=5)**  
    To calculate the price of products directly from any object’s record page, use the Calculate Price button. All pricing actions are associated with a context definition and a pricing procedure so that the pricing data that is processed during the pricing process is stored directly in the Salesforce object.