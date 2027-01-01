---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0ae70af25bce2cebe8a263e32809c5fab6977606871078f44c8fef1a59ba8a9
title: Qualification Rules for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_qualification_rules_for_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8469cc06c99a73685aa44de55797fae455e861cb276757be9739e1b62cfe71c
description: You can use context rules with a qualification rule type to control displaying products in the Qualified or Disqualified tabs in the product list in Industries Cart. The qualification rule evaluates the account's eligibility to add the product to the cart based on the defined rule conditions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualification Rules for Products

You can use context rules with a qualification rule type to control displaying products in the Qualified or Disqualified tabs in the product list in Industries Cart. The qualification rule evaluates the account's eligibility to add the product to the cart based on the defined rule conditions.

For example, you might want to offer certain products to customers purchasing through one channel and a different set of products to customers purchasing through another channel.

**Where Do Qualification Context Rules for Products Run?**

![Qualification rules can determine which products appear in the Qualified or Disqualified tab of the Products list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/qualification_rules_product.jpg)

When creating the product list, the rules engine first queries the shared catalog for all products that are marked orderable, active, effective as of today's date, and that have a price. Then, using that list of products, the context rules framework filters it using qualification context rules, which results in a list of qualified and disqualified products. The qualified products are then passed to the [advanced rules framework](https://help.salesforce.com/s/articleView?id=ind.comms_advanced_rules_framework.htm&release=264.0.0&type=5 "Advanced Rules Framework allows you to design sophisticated natural language criteria along with customizable interfaces to ensure the right products are available to eligible customers at the right price in the right configuration. Advanced Rules determine which products and under what circumstances they apply using Entity Filters, and they are built using Rule Builder. You can use Advanced Rules to create rules that depend on context, product attributes, and multiple criteria."), which refines the list again using its rules. The final output is displayed in the cart's product list, with the qualified products appearing in the Qualified tab and the disqualified products in the Disqualified tab.

Qualification rules execute on carts for all relevant objects - orders, opportunities, or quotes. You cannot use the Context Scope field to only apply rules to specific carts.

**Order of Operations**

![Figure is described in preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/qualification_rule_product_order_of_operations.jpg)

Before you can use qualification context rules for products, you must ensure that the CtxRulesProductsOpenImplementationCtxRulesProductsOpenImplementation is the active and default implementation for ProductAvailabilityOpenInterfaceProductAvailabilityOpenInterface.

You create qualification rules in Vlocity Product Console using reusable context rule components. See [Create Qualification Rule Sets](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5 "Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.").

After creating a qualification rule, you can assign it to a product. See [Qualification Rules - Assigning](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___assigning.htm&release=264.0.0&type=5 "There are multiple ways to assign rule sets with qualification rules.") and [Qualification Rules - Deleting](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___deleting.htm&release=264.0.0&type=5 "There are multiple ways to delete rule sets with qualification rules.").