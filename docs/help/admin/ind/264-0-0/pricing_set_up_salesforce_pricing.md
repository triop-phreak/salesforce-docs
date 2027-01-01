---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e32aafcb3eb83036013d1ceca3307a04c384e92475738cf2ebb6d5dd46a7dc67
title: Salesforce Pricing Basic Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_up_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa0d75079654fee6333584bf9aafc1fc367642a4f067645073d3cca71e8f49cc
description: Salesforce Pricing provides the key tools to manage your pricing infrastructure. To leverage these tools effectively, you must first complete the basic setup detailed in this section. This process represents our recommended base configuration and is a prerequisite for building any custom solution. It ensures essential pricing configuration can be transferred, procedures can be customized, and data can be synced for accuracy. Complete all of the following steps before continuing on to design your pricing solution.
products:
  - Revenue Cloud
release: "264"
---
# Salesforce Pricing Basic Setup

Salesforce Pricing provides the key tools to manage your pricing infrastructure. To leverage these tools effectively, you must first complete the basic setup detailed in this section. This process represents our recommended base configuration and is a prerequisite for building any custom solution. It ensures essential pricing configuration can be transferred, procedures can be customized, and data can be synced for accuracy. Complete all of the following steps before continuing on to design your pricing solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- **[Configure Decision Tables](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_decision_tables.htm&release=264.0.0&type=5)**  
    Decision tables form the foundation of your pricing logic. Salesforce Pricing evaluates complex rules and looks up specific values, such as list prices, discounts, or volume tiers, based on defined input criteria. Configure standard decision tables that pull data directly from your Salesforce objects.
- **[Pricing Recipes Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&release=264.0.0&type=5)**  
    Pricing Recipes in Salesforce Pricing enable you to create and manage detailed pricing strategies. These recipes associate data from selected objects with decision tables to develop comprehensive pricing procedures. Understanding pricing recipes is crucial for successfully leveraging Salesforce Pricing.
- **[Select a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&release=264.0.0&type=5)**  
    To apply pricing rules and logic to calculate the final net price of a product, you must first clone a predefined pricing procedure available with Salesforce Pricing or build a custom one. This is necessary because Salesforce ships a predefined template, not an executable procedure, meaning templates can’t be directly configured for use.
- **[Sync Pricing Data in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&release=264.0.0&type=5)**  
    Regularly sync your pricing data in Salesforce Revenue Cloud to ensure the latest information is available in decision tables that are mapped to a pricing recipe and have their usage type set to Pricing.
- **[Set Up Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&release=264.0.0&type=5)**  
    To ensure transparency and accuracy in final product price determination, utilize Price Waterfall to understand and verify your pricing calculations at each step. This is particularly valuable when tracking complex pricing structures, including volume discounts and other tiered adjustments.
- **[Set Up Price Logs Capture](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_logs_capture.htm&release=264.0.0&type=5)**  
    To collect logs captured by pricing APIs, turn on Price Logs Capture.
- **[Configure Salesforce Pricing Objects](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_salesforce_pricing_objects.htm&release=264.0.0&type=5)**  
    To optimize Salesforce Pricing, configure the page layouts for Product, Price Book Entry, and Price Adjustment Schedule objects to ensure the proper display and functionality of pricing-related fields and related lists, thereby guaranteeing accurate product and service pricing and streamlining sales processes.
- **[Configure Record Sharing for Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_record_sharing_pricing.htm&release=264.0.0&type=5)**  
    For runtime users to access the data created by product designers or catalog admins, set up record sharing for all Salesforce Pricing objects. This configuration is crucial for the seamless execution of pricing processes within Salesforce.