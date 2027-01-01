---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2342607a4bee3329d73003736b793d931cf5273d043771a0aa99bf0405663f
title: Consolidation Strategies for Large Catalogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_model_large_catalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_model_large_catalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03511de7914f530a94ebb4026741c828f8ff6ce091b5d469b94b894c0b39bf58
description: When you model a large or complex catalog, decide whether to use a single constraint model for many products or several models with distinct product sets. Your choice affects performance, maintainability, and how teams share ownership.
products:
  - Revenue Cloud
release: "264"
---
# Consolidation Strategies for Large Catalogs

When you model a large or complex catalog, decide whether to use a single constraint model for many products or several models with distinct product sets. Your choice affects performance, maintainability, and how teams share ownership.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Plan Your Modeling Approach

As your catalog grows, how you divide products across constraint models becomes a key design decision. A constraint model can hold many products, relationships, and rules, but every model has size and performance boundaries. Select an approach that keeps each model within its limits and matches how you organize your products and teams. Use a single large model that contains many products and their shared rules, or multiple models with each scoped to a distinct set of products.

## When to Use a Single Model

Consider a single constraint model when:

- Products share many of the same rules, options, and relationships, and you want to define that shared logic once.
- Rules must span products, such as a compatibility or exclusion rule between items that customers often buy together.
- The full set of products, attributes, and rules fits comfortably within the constraint model size and execution limits.
- A single team owns the products and the modeling logic.

A single model reduces duplication and keeps cross-product rules in one place. As the model approaches its limits, compile and evaluation times increase, so monitor its size as you add content.

## When to Use Multiple Models

Consider multiple constraint models, each with a distinct product set, when:

- Product lines are largely independent and rarely need rules that reference products in another line.
- The combined content would exceed the constraint model size limit or push evaluation time toward the maximum.
- Different teams own different product lines and need to work and release independently.
- You want to limit the blast radius of a change so that editing one product line doesn't risk validation for unrelated products.

Multiple models keep each model smaller, faster to evaluate, and easier to maintain. The trade-off is that rules can't span models, and shared logic must be defined in each model where it applies.

## Guidelines for Dividing a Large Catalog

- Group products by shared rules rather than by catalog hierarchy alone. Products that constrain one another belong in the same model.
- Keep each model well within the size limit so you have room to grow. Splitting a model after it becomes too large is more work than planning boundaries early.
- Factor out reusable structures with relationships and associations so common patterns are easier to maintain. See [Variables, Relationships, and Associations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_model_variables_relationships_associations.htm&release=264.0.0&type=5 "To define how a constraint model configures products, create variables, relationships, and associations for the constraint model.").
- Align model boundaries with team ownership when several teams maintain the catalog.
- Watch evaluation time as models grow. If configuration validation slows down, consider splitting the model along product lines that don't share rules.