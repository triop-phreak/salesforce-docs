---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe6c8ecb726bc57f1a01e082e2e5615e35aba42498841b53f3cc916d488ac79
title: How Constraint Studio Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684a92e1ecff4edd9d08d1ca1905323e0b1965da4f61aa1c08f6810a4d00f419
description: A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.
products:
  - Revenue Cloud
release: "264"
---
# How Constraint Studio Works

A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Elements of a Constraint Model

Constraint Studio combines everything the Constraint Rules Engine needs to evaluate a configuration into a single constraint model.

- Rules and constraints define the conditions a valid configuration must meet, such as which products can be selected together and which combinations aren't allowed.
- Variables hold values that rules reference, so you define a value once and reuse it across multiple rules.
- Controls determine how and when the engine calculates results during a configuration.
- Global constants and global variables provide values that are shared across the entire constraint model. A global constant is a fixed value you reuse anywhere, and a global variable represents a quote header or line-item field whose value comes from the sales transaction context.

## Rule Scope

A rule's scope determines where the engine applies it.

- Product or bundle scope applies to a single product or bundle. You define these rules on the Constraints tab of the product details page.
- Transaction scope applies across multiple products, within bundles, or to an entire quote or order. You define these rules from Transaction Rules.
    - Group scope applies to a group of line items, such as a ramped group.

## Expressions and Grouping Logic

An expression defines a condition that a rule or constraint enforces. Each expression compares a left-hand side element to a right-hand side element with an operator, such as equals or greater than. The left-hand side element comes from the items available in the current context, such as an individual product, a product bundle, a child product within a bundle, an attribute, a field, a variable, a constant, a global variable, or the sales transaction header. For the right-hand side element, you select another element to compare against, or you enter a static value directly or pick one from a predefined list. Each selection filters the options available for the next part of the expression.

Grouping logic controls how multiple expressions combine and the order in which the engine evaluates them. You reference expressions by numbers, group them within parentheses `()`, and connect them with the logical operators `and`, `or`, or `->` (implies). For example, the logic `(1 and 2) or 3` requires that either the conditions defined in expressions 1 and 2 are both true, or that the condition in expression 3 is true.

## The Protect Option

The Constraint Rules Engine is bidirectional. When a rule states that A implies B, the engine can adjust either side of the expression to keep the configuration valid. To stop the engine from changing a particular side, select **Protect** on it. For example, when you protect the left-hand side element of an A implies B rule, the engine keeps A as the sales rep sets it and adjusts B instead, so the rule applies in one direction only.

This option is available only for a Constraints type rule.

## Activate, Validate, and Publish

Constraint Studio saves each rule and constraint as you define it, but your edits don't affect live configurations until you publish. Three steps move a rule into effect.

- Activate marks a rule for inclusion in the constraint model. Activating a rule doesn't put it into effect on its own.
- Validate checks the activated rules for errors. You run validation from the Constraint Model Globals page.
- Publish compiles the activated rules into the constraint model and puts them into effect. The changes apply the next time a sales rep configures a product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Activating a rule only marks it to be included the next time you publish the constraint model. Until you publish, an activated rule has no effect on configurations. A rule you add or change after publishing doesn't apply until you republish the model.