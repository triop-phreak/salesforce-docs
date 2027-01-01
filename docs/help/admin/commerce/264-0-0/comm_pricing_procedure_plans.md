---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb22941a22d46c36f134d221d9bdbce7b9c8783589dacf5b9082a6e3a3d55298
title: Pricing Procedure Plans for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_pricing_procedure_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_procedure_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc9ef4f2f65e7972be0f4d549cc91d37b487ba392a06fb9b7b3c457f91230600
description: Use procedure plans to customize how prices are calculated in your B2B store. A procedure plan is a framework that combines your pricing procedure with optional custom code (Apex hooks). The procedure plan defines the sequence that your custom logic and pricing procedure follow to calculate the final price.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Pricing Procedure Plans for B2B Stores

Use procedure plans to customize how prices are calculated in your B2B store. A procedure plan is a framework that combines your pricing procedure with optional custom code (Apex hooks). The procedure plan defines the sequence that your custom logic and pricing procedure follow to calculate the final price.

With procedure plans, you can:

- Apply different pricing logic to each store in your org.
- Modify pricing inputs before calculations run by using Apex prehooks.
- Modify pricing outputs after calculations run by using Apex posthooks.

A procedure plan consists of three main components:

- Context Definition: Defines the data structure used during pricing, such as account information and pricing attributes.
- Pricing Procedure: Contains your core pricing logic, rules, and calculations.
- Apex Hooks: Custom code used to integrate external systems or apply business logic that isn't possible with standard pricing rules.

Run Apex hooks before or after the pricing procedure to customize the final price calculation. For example, to calculate standard discounts and also add an environmental recycling fee, use a procedure plan. Your standard pricing procedure runs first to calculate the base price and apply volume-based discounts. Then an Apex posthook runs to calculate the recycling fee based on the discounted price and add it to the final total.

- **[Considerations for Pricing Procedure Plans](https://help.salesforce.com/s/articleView?id=commerce.comm_procedure_plan_considerations.htm&release=264.0.0&type=5)**  
    Review these considerations when working with pricing procedure plans in your B2B store.
- **[Configure Pricing Procedure Plans for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_pricing_procedure_plans.htm&release=264.0.0&type=5)**  
    Configure pricing procedure plans to customize how pricing is calculated in your B2B stores. Create a procedure plan from the default Commerce procedure plan template and then customize it with your own context definitions, pricing procedures, and Apex hooks.
- **[Customize B2B Store Pricing with Apex Hooks](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_pricing_apex_hooks.htm&release=264.0.0&type=5)**  
    To support unique pricing scenarios, add custom Apex logic to your pricing procedure plans. You can use Apex hooks to apply custom business logic that modifies the pricing context before or after your pricing procedure runs. Apex hooks are custom code that run at specific points in the pricing procedure plan.

#### See Also

- [Configure Pricing Procedure Plans for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_pricing_procedure_plans.htm&release=264.0.0&type=5 "Configure pricing procedure plans to customize how pricing is calculated in your B2B stores. Create a procedure plan from the default Commerce procedure plan template and then customize it with your own context definitions, pricing procedures, and Apex hooks.")
- [Customize B2B Store Pricing with Apex Hooks](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_pricing_apex_hooks.htm&release=264.0.0&type=5 "To support unique pricing scenarios, add custom Apex logic to your pricing procedure plans. You can use Apex hooks to apply custom business logic that modifies the pricing context before or after your pricing procedure runs. Apex hooks are custom code that run at specific points in the pricing procedure plan.")