---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd79f6b0dd1793e792923329954116e4b487030fe850b2c9237f93ecf36ccec
title: Advanced Rules Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_advanced_rules_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_advanced_rules_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89ce17daadabdadd5fe53039ea64300822ac55c4081e1ac2db96f2d25835e83c
description: Advanced Rules Framework allows you to design sophisticated natural language criteria along with customizable interfaces to ensure the right products are available to eligible customers at the right price in the right configuration. Advanced Rules determine which products and under what circumstances they apply using Entity Filters, and they are built using Rule Builder. You can use Advanced Rules to create rules that depend on context, product attributes, and multiple criteria.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Advanced Rules Framework

Advanced Rules Framework allows you to design sophisticated natural language criteria along with customizable interfaces to ensure the right products are available to eligible customers at the right price in the right configuration. Advanced Rules determine which products and under what circumstances they apply using Entity Filters, and they are built using Rule Builder. You can use Advanced Rules to create rules that depend on context, product attributes, and multiple criteria.

Salesforce provides the following rule types: Compatibility, Pricing, and Availability & Eligibility rules.

- Compatibility rules: Use product relationships to ensure products ordered in Industries Cart are compatible based on conditions in order line items and related objects. They are also known as Configuration or Validation rules.
- [Pricing rules](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_rules.htm&release=264.0.0&type=5 "Pricing rules determine the price of the products in the cart. They use calculation procedures to calculate the appropriate prices and apply discounts. When you create a pricing rule, you specify a calculation procedure as the rule action.") change standard pricing and operate on order line items in Industries Cart.
- [Availability & Eligibility rules](https://help.salesforce.com/s/articleView?id=ind.comms_availability_and_eligibility_rules.htm&release=264.0.0&type=5 "Availability and eligibility rules provide the ability to show or hide products based on location, account attributes, and other related information. The rules determine if a customer can obtain specific products and ensure that only the appropriate offers or products are displayed to the customer. The rules provide the ability to show or hide objects based on location, account attributes, and other related information.") are legacy rules that display or hide products in Industries Cart's product list based on conditions in opportunity, quote or order header data or data in related objects such as Accounts or Assets. (Except in certain circumstances, these rules have been replaced by context rules.)

Advanced Rules Framework works in tandem with Context Rules Framework. To understand which type of rule to use in each situation, see [Context Rules or Advanced Rules: What Type to Use?](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules_or_advanced_rules__what_type_to_use_.htm&release=264.0.0&type=5 "Because context rules and the advanced rules frameworks work together, you must determine what type of rule to use to accomplish your business objective.")

Salesforce provides a configure, price, quote (CPQ) rules framework. Rules are associations of entity filters and actions. Entity filters evaluate objects for specific conditions. Rules execute actions on qualified objects.

You can create and implement reusable rules using the Rule Builder. Each rule is built using natural language. The natural language and visual Rule Builder enables designing new offers and managing promotions through availability, eligibility, compatibility, and pricing rules. Rules use filters to identify a set of items, and then apply one or more action steps to each remaining item. You can choose from existing filters and actions, or you can create new ones.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

- The chaining of Advanced Rule execution and validations are not supported. Within a single API transaction, the result of one rule does not affect the execution of the other.
- To ensure all validation issues are addressed, you must make an additional `runCartValidation` API call.

For example, if an Auto-Add rule adds a product, it will not automatically trigger validation for a Recommends or Requires rule.

- **[About Build Rules and Entity Filters](https://help.salesforce.com/s/articleView?id=ind.comms_about_build_rules_and_entity_filters.htm&release=264.0.0&type=5)**  
    Before building a Rule, you must create all of the associated Entity Filters, Rule Filters, and Rule Actions. Also, you must create all of the Rule Action procedures.
- **[Rules for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_rules_overview.htm&release=264.0.0&type=5)**  
    Salesforce provides an Industries Configure, Price, Quote (CPQ) rules framework. Rules are associations of entity filters and actions. Entity filters evaluate objects for specific conditions. Rules execute actions on qualified objects.
- **[Product Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_product_relationships_overview.htm&release=264.0.0&type=5)**  
    Products can be related to one another. For example, a product may require, exclude, or recommend another product. You can define relationships between products using Product Relationship objects. Product Relationship objects are then used in compatibility rules to ensure that the correct combination of products is ordered. For example, if a customer orders Product A, the interface may recommend Product B.
- **[Setting Up an Availability or Eligibility Rule to Exclude Declined Products](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5)**  
    This topic provides an example of how to configure an availability or eligibility rule where all products that have been declined as part of the account offers within the last 12 months are excluded from the product list. Eligibility and availability rules must be created against the Header object (Opportunity, Quote , Order). This example is based on the Opportunity object.
- **[Setting Up an Attribute Configuration Rule to Modify Attributes Across Line Items](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_a_vlocity_attribute_configuration_rule_to_modify_attributes_across_line_items.htm&release=264.0.0&type=5)**  
    This topic provides an example of how to define a configuration rule in which a parent line item modifies the attributes of a child line item.