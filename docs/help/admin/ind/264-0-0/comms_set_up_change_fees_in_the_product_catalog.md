---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 257beac4b02c108655f97109835acb4c39cf902eefb07fef3981cf66f231a252
title: Set Up Change Fees in the Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_change_fees_in_the_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_change_fees_in_the_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 584361224daa98f52649360aec6086ef1a34a813106f2a3b198c7745dd38962d
description: Service providers often charge fees for making changes to existing plans to cover their costs. As a service provider, you can charge change fees.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Change Fees in the Product Catalog

Service providers often charge fees for making changes to existing plans to cover their costs. As a service provider, you can charge change fees.

Consider the following situation:

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Charging a One-Time Fee When You Downgrade a Plan

Your customer, Jane Doe, decides to downgrade from the unlimited data plan to a limited plan because she's going on a silent retreat and will not be using her phone service or data plan. In order for her to downgrade, you charge her a one-time change fee of $20 because she's making this change within a month of upgrading.

Consider these decisions when you apply change fees:

- First, determine the change fee amount you want to apply when your user decides to change plans. Determine if this is a one-time fee.
- Next, decide the specific situation to which you will apply the change fee. For example, you may decide to apply change fees only when users downgrade their plans.
- Then, configure and build rules to trigger the change fees.
- Finally, create the offer migration plan that will apply the change fee based on the configuration rules you have built.

Follow these steps to set up the change fee process.

1. Set up a product with a relationship type and the related product.
    
    The change fee product can be modeled as part of the bundled offering or a stand-alone fee product. For example, you can set the relationship type to be auto-add whenever a customer wants to downgrade their plan from unlimited data to limited data.
2. Define two filters to be triggered when the condition is true for the quote or order:
    
    - Qualification filters.
    - Evaluation filters.
    
    See [Entity Filter Types](https://help.salesforce.com/s/articleView?id=ind.comms_entity_filters_overview.htm&release=264.0.0&type=5 "Each rule may have an entity filter, which filters out the orders on which to run, and a rule action, which defines what the rule does. Therefore, entity filters are also called rule action filters or rule filters. Rules use entity filters to determine which items in an order are subject to the rule action. Rules can contain one filter or many filters, depending on the business logic that the rule implements. Filters are reusable. For example, as part of a promotion, you might create a filter to identify premises where the service activation date is 45 days or less. After a filter is created, it's available for use in any rule that requires it.").
3. Define rules to be triggered when the condition is true for the quote or order.
    
    - Configuration rules: Make sure to link the product relationship and qualification filters to the rule. See [Context Rules and Advanced Rules Frameworks](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules_and_advanced_rules_frameworks.htm&release=264.0.0&type=5 "Industries CPQ has two rules frameworks that work in tandem: context rules and advanced rules.").