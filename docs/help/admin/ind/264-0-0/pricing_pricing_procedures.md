---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5534962138401f83cc6f13ebacf55d1ea5765bdce440f88d242f0039a12846e
title: Build Your Pricing Procedures Using Salesforce Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718221355eca4d47e187f93cb574080f8233691f6109e9eac3130558dad565f1
description: Pricing procedures are fundamental to all pricing strategies in Revenue Cloud , enabling businesses to implement dynamic pricing rules and efficiently calculate a product's final net price. They act as the core engine for pricing calculations in Salesforce Pricing, providing a flexible and powerful way to manage both simple and complex pricing scenarios.
products:
  - Revenue Cloud
release: "264"
---
# Build Your Pricing Procedures Using Salesforce Pricing

Pricing procedures are fundamental to all pricing strategies in Revenue Cloud , enabling businesses to implement dynamic pricing rules and efficiently calculate a product's final net price. They act as the core engine for pricing calculations in Salesforce Pricing, providing a flexible and powerful way to manage both simple and complex pricing scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Pricing procedures calculate prices using your data. They pull information from wherever the relevant data is, for example, from decision tables, formulas, and custom objects. These procedures are made up of rules, conditions, and formulas, and you can easily configure them to create smart, flexible pricing strategies that change as your business does. Furthermore, they provide a visual representation of calculations using Price Waterfall, simplifying the understanding and management of complex pricing scenarios.

While you technically can create custom pricing procedures, we strongly recommend leveraging the predefined pricing procedures. They are designed to ensure consistency across all your pricing, and deliver accurate pricing calculations every time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For help troubleshooting pricing procedure issues, see [Troubleshooting Pricing Procedure Issues](https://help.salesforce.com/s/articleView?id=005132312&type=1&language=en_US).

- **[Understand Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_pricing_elements.htm&release=264.0.0&type=5)**  
    Pricing elements are the primary components that make up a pricing procedure in Salesforce Pricing within Revenue Cloud. They are the building blocks, where each element represents a step in the calculation of a product's final price. Understanding pricing elements is essential for successfully defining and calculating product prices and creating customized pricing strategies.
- **[Prerequisites to Build Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_build_pricing_procedures.htm&release=264.0.0&type=5)**  
    Before you begin creating pricing procedures and adding elements to them, ensure you have completed these prerequisites. Understanding the fundamentals is crucial for successful implementation and operation of your pricing strategies.
- **[Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&release=264.0.0&type=5)**  
    Assemble a pricing procedure using pricing elements and ensure accurate pricing for your products.
- **[Simulate and Activate Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&release=264.0.0&type=5)**  
    Test and validate that your pricing rules and values added to your pricing procedure return accurate results. If your procedure doesn’t work as expected, edit your values or variables, and try again. When you’re satisfied, activate your pricing procedure.
- **[Simple Pricing Procedure Example](https://help.salesforce.com/s/articleView?id=ind.pricing_simple_pricing_procedure_example.htm&release=264.0.0&type=5)**  
    Let’s configure and simulate a simple pricing procedure using some common pricing elements to calculate discounts for a laptop.
- **[Use the Default Revenue Cloud Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.qocal_use_default_revenue_pricing_procedure.htm&release=264.0.0&type=5)**  
    While you can create custom pricing procedures, we strongly recommend using the predefined versions. These predefined procedures bring consistency to your org and deliver accurate calculations.
- **[Automate Context Tag Mapping with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.pricing_einstein_generative_ai_for_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Map context tags with ease and greater accuracy by embedding Einstein generative AI in your pricing elements.
- **[Set Up Parallel Pricing Element Execution](https://help.salesforce.com/s/articleView?id=ind.pricing_execute_pricing_elements_in_parallel.htm&release=264.0.0&type=5)**  
    Run multiple pricing procedures concurrently or use parallel processing within a single pricing procedure to ensure faster and more efficient pricing, especially in complex scenarios.
- **[Decision Explainer for Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_decision_explainer_salesforce_pricing.htm&release=264.0.0&type=5)**  
    Use Decision Explainer to customize the Salesforce Pricing waterfall structure and generate dynamic explanations for the resulting pricing outcomes.