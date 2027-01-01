---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c292e75d8a876b42b381473904fffe79489caf4a91764f95fa623412b390769e
title: Rule and Constraint Types in Constraint Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_rule_and_constraint_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_rule_and_constraint_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19288c66b972d84e08fa89d1bc7cbe735b8c4eb1fced00ad006feb879c4d9545
description: Constraint Studio provides several rule and constraint types, each of which controls a product configuration in a different way. Review what each type does so you can choose the right one.
products:
  - Revenue Cloud
release: "264"
---
# Rule and Constraint Types in Constraint Studio

Constraint Studio provides several rule and constraint types, each of which controls a product configuration in a different way. Review what each type does so you can choose the right one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Bundled product rules and transaction scope rules support all types. Simple product rules support only the Constraint, Message, and Rule types.

## Auto-Exclude

An Auto-Exclude rule removes a component from a configuration, or prevents the sales rep from adding it, when a condition is true. For example, when an order includes a laptop, exclude an incompatible mouse.

## Auto-Include

An Auto-Include rule adds a required component, or preselects a default component, when a condition is true. Use it to make sure that certain products are configured together. For example, when an order includes a laptop, add a compatible laptop bag.

An Auto-Include rule runs in one of two modes.

- Add Required Items: Adds the components and prevents the sales rep from removing them.
- Add Default Items: Preselects the components as a starting point that the sales rep can change or remove.

## Constraints

A constraint enforces a condition that must stay true for a configuration to be valid. Sales reps must adhere to the defined condition to configure the product successfully.

Constraint Studio offers three kinds of constraint.

- Constraint: A condition that must be true and can't be overridden. Define one or more expressions that must be true, or make one condition depend on another. For example, when an order has six or more laptops, the shipping address must be in the United States.
- Preference: A preferred condition that the Constraint Rules Engine applies when possible. If the sales rep's input violates the condition, the configuration continues and shows a message instead of failing. For example, when the display is 2K, the display size should be 15 inches or larger, but a sales rep can select a smaller size and continue the configuration. They see an error message indicating that the display size should be 15 inches or larger.
- Table Constraint: A constraint defined as a table of allowed combinations. For example, a table of the processor, memory, and storage options that a laptop supports together.

## Message

A Message rule shows a message to the sales rep when a condition is true. Depending on its type, the message can inform the sales rep or require them to act before continuing with the configuration. For example, a message can show a promotional offer on a selected product. When a laptop's price is over 1,000, the message shows that the item qualifies for a 5% discount.

A message can be one of three types, which set its severity and how it's enforced.

- Info: An informational message doesn't require the sales rep to take any action.
- Warning: A warning message lets the sales rep keep working on the current task but blocks them from moving to the next step on the configuration page until they address the issue described in the message.
- Error: An error message blocks the sales rep from continuing the current task on the configuration page until they fix the error described in the message.

## Recommend

A Recommend rule suggests a related product to the sales rep when a condition is true. For example, when an order includes a laptop, recommend an extended warranty.

## Rule

A Rule triggers a dynamic action to hide, disable, or show products, components, attributes, or values on the configuration interface when a condition is true. For example, on a bundle, hide a component to remove it from the selection menu, or disable a component to keep it in the menu but prevent the sales rep from selecting options for it.

Rule type has two parts beyond its condition.

- Action: Defines the action taken on the target element when the condition is true. Hide removes the element from view, Disable keeps it visible but blocks selection, and Show displays a hidden element.
- Target: Defines the element that the action applies to. Select Product to apply the action to a product, or Product Component to apply it to a bundle component or a product classification.

To create a rule or constraint of any type, see [Define Constraints for a Simple or Bundled Product](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_constraints.htm&release=264.0.0&type=5 "On the Constraints tab, define the rules and constraints that control how sales reps configure a simple or bundled product, along with the variables, attribute properties, and controls that support them.") and [Define Transaction-Scope and Group-Scope Rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_transaction_rules.htm&release=264.0.0&type=5 "Define rules that span multiple products, bundles, or product classes across a whole transaction, or that apply to a group of line items within the transaction."). For how expressions work, see [How Constraint Studio Works](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_how_it_works.htm&release=264.0.0&type=5 "A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.").