---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 973c121fb5f6c89613949436704e5687644f4ee6601947f66e969c4be44c1ec1
title: Design Your Pricing Model in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea24dbc6a2fb5a76fa64cdeb56a6fde5ec6e0b6469cb0d2f5ce82c800c8cb45f
description: Salesforce Pricing provides a unified platform for consistent, compliant, and accurate pricing for your products. Businesses can define standard prices for their products and apply discounts through price adjustments for a range of scenarios including volume discounts, subscription pricing, bundle pricing, and more.
products:
  - Revenue Cloud
release: "264"
---
# Design Your Pricing Model in Revenue Cloud

Salesforce Pricing provides a unified platform for consistent, compliant, and accurate pricing for your products. Businesses can define standard prices for their products and apply discounts through price adjustments for a range of scenarios including volume discounts, subscription pricing, bundle pricing, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Sales reps benefit from real-time access to precise pricing and the ability to directly apply relevant discounts, giving them clear visibility into the final price. This is especially valuable for negotiating large quotes and winning complex deals. Sales reps also get the information they need to explain quotes to customers through a detailed price adjustment log (the price waterfall), enhancing transparency and trust.

Salesforce Pricing also offers prebuilt integrations with other Revenue Cloud components like Transaction Management, and allows for custom pricing actions and third-party API integrations.

To get started with Salesforce Pricing, refer to these resources. We recommend working through these sections in order.

- **[Begin Using Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_discover_and_explore.htm&release=264.0.0&type=5)**  
    Enable Salesforce Pricing to efficiently set up, manage, and implement pricing strategies. Tailor the experience of using Salesforce Pricing for all users using permission sets to give them precise access to what they need.
- **[Salesforce Pricing Basic Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Salesforce Pricing provides the key tools to manage your pricing infrastructure. To leverage these tools effectively, you must first complete the basic setup detailed in this section. This process represents our recommended base configuration and is a prerequisite for building any custom solution. It ensures essential pricing configuration can be transferred, procedures can be customized, and data can be synced for accuracy. Complete all of the following steps before continuing on to design your pricing solution.
- **[Salesforce Pricing Advanced Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_advanced_pricing_setup.htm&release=264.0.0&type=5)**  
    Salesforce Pricing provides advanced setup options to customize and extend its core functionalities that is crucial for leveraging the product's full power and tailoring it to specific business needs.
- **[Considerations for Importing and Exporting Pricing Data](https://help.salesforce.com/s/articleView?id=ind.pricing_considerations_for_importing_and_exporting_pricing_data.htm&release=264.0.0&type=5)**  
    Use a packaged file to import and export pricing metadata from one org to another, including pricing recipes, decision tables, context definitions, and pricing procedures. These metadata components are crucial for ‌pricing processes, where pricing procedures use recipes for accurate calculations.
- **[Price Books and Cost Books](https://help.salesforce.com/s/articleView?id=ind.pricing_price_books_and_cost_books.htm&release=264.0.0&type=5)**  
    Track the expenses associated with manufacturing a product in a cost book, and record the product's selling price in a price book. You can have multiple price books and cost books in your Salesforce org.
- **[Explore Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_schedules_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Implement dynamic pricing strategies by automating price calculations and adjustments based on various factors like quantity or product attributes. Build flexible pricing models that optimize revenue and adapt to specific market conditions or customer needs.
- **[Build Your Pricing Procedures Using Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&release=264.0.0&type=5)**  
    Pricing procedures are fundamental to all pricing strategies in Revenue Cloud , enabling businesses to implement dynamic pricing rules and efficiently calculate a product's final net price. They act as the core engine for pricing calculations in Salesforce Pricing, providing a flexible and powerful way to manage both simple and complex pricing scenarios.
- **[Use Pricing Elements in Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&release=264.0.0&type=5)**  
    Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how prices are calculated and applied in Revenue Cloud .
- **[Unique Pricing Scenarios](https://help.salesforce.com/s/articleView?id=ind.pricing_unique_pricing_scenarios.htm&release=264.0.0&type=5)**  
    Learn how complex pricing scenarios, from product interdependencies to honoring long-term customer agreements, impact sales efficiency and customer satisfaction. Discover how Salesforce Pricing provides the sophisticated capabilities needed to manage these unique challenges and drive revenue.
- **[Access Your Pricing Information](https://help.salesforce.com/s/articleView?id=ind.pricing_access_your_pricing_information.htm&release=264.0.0&type=5)**  
    View your product pricing either in a simple list view or using custom grid components making it easier to analyze and compare data. Use the discount calendar to show all applied discounts for a product.
- **[Salesforce Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_limits.htm&release=264.0.0&type=5)**  
    Review the default limits for Salesforce Pricing’s components and their usage. To modify the set default values, ask your Salesforce administrator to raise a support ticket.