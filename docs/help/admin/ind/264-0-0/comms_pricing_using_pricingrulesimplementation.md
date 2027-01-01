---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf0ee2b67fd34e46dadc9d682be06e06ad1e1306f67d01b37cdb6f87ec89fa1
title: Pricing Using PricingRulesImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_pricing_using_pricingrulesimplementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_pricing_using_pricingrulesimplementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f022e2af3b42b7115beaf5fed9b6f9e8d313b86ddd0f07a10c2d59c84d639b2
description: ​Salesforce Industries Communications, Media, and Energy supports multiple pricing paradigms. Salesforce recommends using the current paradigm, which assigns prices using price lists. But you can also assign prices using price books and the PricingRulesImplementation. This is the original pricing paradigm supported by ​Salesforce Industries Communications, Media, and Energy releases 15 and earlier, supported for backward compatibility.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pricing Using PricingRulesImplementation

​Salesforce Industries Communications, Media, and Energy supports multiple pricing paradigms. Salesforce recommends using the current paradigm, which assigns prices using price lists. But you can also assign prices using price books and the PricingRulesImplementation. This is the original pricing paradigm supported by ​Salesforce Industries Communications, Media, and Energy releases 15 and earlier, supported for backward compatibility.

In this paradigm, pricing steps are driven by a flow. Each step in the flow follows a natural language layout. You can set filters and actions to apply a flow to orders.

- The flow drives the rule execution: Which rules do I execute for pricing?
- Rules execute multiple filters: Which order lines should be adjusted?
- The filters trigger pricing actions: How should I change the pricing?

Pricing rules perform the following process:

1. Get list prices.
2. Apply existing customer prices.
3. Apply discounts.
4. Apply taxes.
5. Save the pricing to the order.

A pricing specification in the definition of the product or service. Offers and product specifications have charges. Charges can be a cost or a price, one-time, recurring, or usage-based. You can use simple pricing or a pricing matrix. Discounts are alterations to prices. You can discount by a specific amount or by a percentage. Alterations can apply to simple or matrix prices.

Pricing overrides can be incremental or absolute. Incremental overrides start with a base price and then take an amount off of that price. Absolute overrides entirely override the base price. Overrides apply in the context of an offer, an account, or a contract.

A contract can drive pricing. The contract contains customer-specific discounts for products. When that customer orders those products, they see the prices that the frame contract specifies. Frame contracts enable customer-specific pricing. A frame contract stores individual product and discount configurations.

Pricing actions include:

- Calculation procedures
- Offering procedures
- Product relationships
- Entity filters

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You need not use the Salesforce pricing engine. You can use the pricing interface to call a third-party pricing implementation. You need not use pricing rules to implement pricing either.

- **[Setting Up Pricing Matrices Using the PricingRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_pricing_matrices_using_the_pricingrulesimplementation.htm&release=264.0.0&type=5)**  
    This topic is for deployments using the PricingRulesImplementation and/or ​Salesforce Industries Communications, Media, and Energy Releases 15 and earlier.
- **[Create a Pricing Matrix Omnistudio Data Mapper Extract (JSON)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_extract__json_.htm&release=264.0.0&type=5)**  
    To create a pricing matrix, first create a Data Mapper of type Extract (JSON).
- **[Create a Pricing Matrix Omnistudio Data Mapper of Type Load (JSON)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_of_type_load_json_.htm&release=264.0.0&type=5)**  
    The second step in creating a pricing matrix is creating a Data Mapper of type Load(JSON). The Data Mapper uses generated values from the calculation procedure and puts it into the order item or other object. The example in this topic uses the OneTimeTotal field with the nonrecurring charge value on the line item object.
- **[Create a Calculation Matrix to Look Across Multiple Inputs](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_matrix_to_look_across_multiple_inputs.htm&release=264.0.0&type=5)**  
    Use a calculation matrix to perform a lookup across multiple inputs and return the corresponding output. In calculation matrices, headers are inputs or outputs—at least one output must be defined. Input column data types must exactly match the incoming data types or the lookup won’t work. Input rows must be unique and resolve to a single output.
- **[Create a Calculation Procedure for a Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_procedure_for_a_pricing_matrix.htm&release=264.0.0&type=5)**  
    To create a pricing matrix, you must create a declarative calculation procedure.
- **[Create an Entity Filter for a Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_entity_filter_for_a_pricing_matrix.htm&release=264.0.0&type=5)**  
    When creating a pricing matrix, you must create a rule action entity filter that invokes the pricing flow under specific conditions. In this example, the rule action entity filter specifies that quantities correspond to pricing actions.
- **[Create a Rule for a Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_rule_for_a_pricing_matrix.htm&release=264.0.0&type=5)**  
    When using a pricing matrix, you must create a rule that invokes the rule action entity filter. The rule connects the calculation procedure and entity filter.
- **[Create a Pricing Rules Flow](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_rules_flow.htm&release=264.0.0&type=5)**  
    To use a pricing matrix, you must create a pricing rules workflow, or flow.