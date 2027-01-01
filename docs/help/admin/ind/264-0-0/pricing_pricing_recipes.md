---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27de8ad18c54f5a0c6628e93f306bef4df4d4066804c81fd28aa925446f957e7
title: Pricing Recipes Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f56aadf6d543ffd66e10aade8ab2d2ae955fa2ed07d8bba75f1d133011380a
description: Pricing Recipes in Salesforce Pricing enable you to create and manage detailed pricing strategies. These recipes associate data from selected objects with decision tables to develop comprehensive pricing procedures. Understanding pricing recipes is crucial for successfully leveraging Salesforce Pricing.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Recipes Setup

Pricing Recipes in Salesforce Pricing enable you to create and manage detailed pricing strategies. These recipes associate data from selected objects with decision tables to develop comprehensive pricing procedures. Understanding pricing recipes is crucial for successfully leveraging Salesforce Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## How Pricing Recipes Work

A pricing recipe groups decision tables that serve as a data source for your pricing infrastructure. Pricing recipes also provide a one-point configuration for how decision tables are used within procedures.

Salesforce Pricing offers you flexible, data-model independent pricing, retrieving values from any field. You can map a pricing recipe to a decision table, then use Dynamic Output Mapping to define custom outputs for your elements. This provides precise control over pricing calculations. We simplify setup with a predefined recipe and standard decision tables, accelerating your procedure creation.

![View pricing recipes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_view_pricing_recipes.png)

- **[Select a Pricing Recipe for Your Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_recipes.htm&release=264.0.0&type=5)**  
    Every Salesforce org requires a pricing recipe to define its pricing strategy. When Salesforce Pricing is activated, your org is automatically set up with a predefined recipe, though you can only have one active pricing recipe at a time. This recipe is essential for managing detailed pricing procedures.
- **[Create a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.pricing_create_new_pricing_recipe.htm&release=264.0.0&type=5)**  
    Learn how to create a custom pricing recipe to group and associate your custom decision tables, enabling precise control over pricing calculations in your Salesforce org. This task is essential when the predefined recipe doesn't meet your specific business needs. Use the Subtype field to set up the default pricing recipe and decision tables for each cloud, such as Revenue Cloud or Life Sciences Cloud. While building or editing a pricing procedure, element lookups display only the decision tables linked to the default recipe of that procedure's subtype.
- **[Modify Price Adjustment Matrices](https://help.salesforce.com/s/articleView?id=ind.pricing_modify_price_adjustment_matrices.htm&release=264.0.0&type=5)**  
    Customize your pricing recipes by associating them with decision tables, allowing you to offer customers discounts based on specific conditions.
- **[Sync Decision Tables in a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_decision_tables_in_a_pricing_recipe.htm&release=264.0.0&type=5)**  
    To sync decision tables for a specific pricing recipe: