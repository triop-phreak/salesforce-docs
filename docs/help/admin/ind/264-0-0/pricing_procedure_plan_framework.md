---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db88be79bd72277356e3e42d6d3248d0fa65547ab3e57dca5da1fddc6485f83a
title: Build and Manage Your Procedure Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_procedure_plan_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_plan_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cba7db02f742126bfd6f7d5976afa6d3af9a81d600793424679b09387831071
description: Use the Procedure Plan Setup framework to set up your procedures, configure the procedure execution settings, and relate them to a context definition in one centralized location. You can use the predefined templates to build your procedure plan definitions or create a custom definition for your unique use cases.
products:
  - Revenue Cloud
release: "264"
---
# Build and Manage Your Procedure Execution

Use the Procedure Plan Setup framework to set up your procedures, configure the procedure execution settings, and relate them to a context definition in one centralized location. You can use the predefined templates to build your procedure plan definitions or create a custom definition for your unique use cases.

Procedure plan definitions consist of various sections that you can organize in any order. Each section must have at least one procedure or contain a set of procedures that can be executed based on specific criteria. You can configure these criteria by using default settings or rule-based criteria that best fit your business needs.

Before you create a procedure plan, understand these key terms.

 
| Term | description |
| --- | --- |
| Procedure Plan Definition | A procedure plan definition combines multiple procedures into a single, unified plan. You can arrange these procedures in any order to meet your business needs. Each plan contains sections and subsections that are configured using simple decision tables or complex, rule-based criteria. |
| Procedure Plan Section | The various sections added to define a procedure plan. Each section allows you to set up a specific type of procedure. |
| Phase | A phase represents a stage in your business lifecycle, used to organize procedures and link them to the correct business context. |
| Resolution Type | A resolution type determines how a procedure is selected for a section of your plan. You can either set it to Default, which allows you to manually pick a procedure from a list, or you can choose Rule-Based, which lets the system automatically select the correct procedure by evaluating a set of predefined criteria. |
| Read Context Mapping | This mapping is used at the start of the procedure. It reads necessary input data from a Salesforce object such as Quote or Order the to the context definition to set the context for pricing logic execution. |
| Save Context Mapping | This mapping is used at the end of the procedure. It saves the calculated results from the context definition such as prices or discounts back to the fields in the associated Salesforce objects storing in the final output. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- Before you begin creating your procedure plan definitions, you must enable Context Service in your org. To enable Context Service, go to Setup, in the Quick Find box, search and select **Context Service Settings**. Turn on Context Definitions.

- **[Understand the Order of Execution for Place Sales Transaction](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_the_order_of_execution_for_place_sales_transaction.htm&release=264.0.0&type=5)**  
    When you create or update a quote or order using the Place Sales Transaction API, Revenue Cloud processes the request through a defined order of execution. This order describes how configuration, pricing, Apex hooks, and automation run during transaction processing. Understanding this order helps you determine where pricing logic runs and how context data is processed when using Place Sales Transaction.
- **[Create Procedure Plans](https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plans.htm&release=264.0.0&type=5)**  
    To create a flexible and comprehensive workflow that adapts to your business needs, use a Procedure Plan Definition to combine and sequence individual procedures into a single, unified plan. You can start quickly with a predefined template or customize one from scratch to meet your unique requirements.
- **[Customize Your Procedure Plans With Apex Hooks](https://help.salesforce.com/s/articleView?id=ind.pricing_customize_pricing_procedures_with_apex_hooks.htm&release=264.0.0&type=5)**  
    To support unique pricing scenarios, add custom Apex logic to your pricing procedure plans. You can use Apex hooks to apply custom business logic that modifies the pricing context after a quote line is configured. Use an Apex prehook to adjust pricing based on product attributes before it's priced, and an Apex posthook to handle pricing changes for groups and other Quote object elements after pricing. When a sales rep configures a product or changes a group of quote line items, the pricing procedure plan changes the pricing based on the instructions in Apex.
- **[Use the Procedure Plan Framework](https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_procedure_plan_framework.htm&release=264.0.0&type=5)**  
    To ensure your procedures run in the correct order and pricing is applied consistently to a quote, create a new procedure plan.
- **[Export and Import Procedure Plans](https://help.salesforce.com/s/articleView?id=ind.pricing_export_and_import_procedure_plans.htm&release=264.0.0&type=5)**  
    Package procedure plans to export and import them across Salesforce orgs.
- **[Procedure Plan Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_procedure_plan_limits.htm&release=264.0.0&type=5)**  
    Multiple pricing procedures can be stitched together within a single procedure plan. If you need to configure multiple procedures sequentially, consider these limitations.