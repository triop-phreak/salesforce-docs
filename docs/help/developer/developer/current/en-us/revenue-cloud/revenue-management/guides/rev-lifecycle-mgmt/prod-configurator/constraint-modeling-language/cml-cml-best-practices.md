---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b03b2cf22b7c4ffa6600f2f1535a27c6cbcb1d4313a3cf91ab7fe2449640c4f8
title: Constraint Modeling Language (CML) Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-cml-best-practices.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd64ee6f8b7cc2db4da3b251ca3a3e239c8eca14aa17f1b5a1cd705c91918a4c
products:
  - Revenue Cloud
---

# Constraint Modeling Language (CML) Best Practices

To prevent performance degradation or unexpected behaviors when the constraint engine executes CML code, follow these practices when writing code.

For performance guidelines and tips on troubleshooting, see [Debugging Constraint Modeling Language (CML)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-debugging-cml.md).

## Limit What the Constraint Engine Tests

- **[Relationship Cardinality: Specify the Smallest Range Required](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-cardinality.md)**


    Specify the smallest required cardinality for a variable so the constraint engine tests fewer combinations of values and performs better.

- **[Variable Domains: Keep Domains as Small as Possible](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-domains.md)**


    A variable domain is the set of all possible values that the variable can take. Keep domains as small as possible to reduce the combinations that the constraint engine tests.

- **[Decimals and Doubles: Consider the Impact of Scale on Performance](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-scale.md)**


    Scale is the number of digits that follow the decimal point in a decimal or double. Consider its impact on performance before using decimals and doubles in expressions.

- **[Relationships: Combine Relationships to Reduce Performance Impact](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-combine-relationships.md)**


    Creating multiple relationships on a type can impact performance. When possible, combine relationships to improve performance.

- **[Calculating Values: Put Calculations Inside of Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-calculations.md)**


    To calculate a value, put the calculation inside of a constraint instead of in an inline expression.

- **[Access Quantity in CML: Cardinality and Attribute Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-access-quantity.md)**


    There are two ways to access quantity in CML. Use cardinality constraints and attribute constraints correctly for best performance.

## Control the Order of Evaluation

- **[Relations Without PCG: Follow Order in Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-relation-order.md)**


    Order of relations matters for constraint evaluation. Specify the relations used in the left side of the constraints first.

- **[PCG Group Relations: Follow Order in Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-pcg-group-relations.md)**


    Order the Product Component Group (PCG) group relations in the way they appear in the constraints.

- **[Sequence: Use the Sequence Variable Annotation to Specify the Order of Execution](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-sequence.md)**


    Use the sequence variable annotation to specify the order in which the constraint engine sets values for a constraint model's attributes and relationships.

- **[Sequence and Configurable: Control Whether the Solver Overrides User Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-sequence-configurable.md)**


    Using the configurable property with the sequence variable affects how the solver handles attributes and whether it overrides user input.

- **[Dependent Logic: Use Configurable Variable Annotation to Prevent Premature Default Assignment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-dependent-logic.md)**


    Use the configurable variable annotation on a target attribute to prevent the engine from assigning a default value before your calculation and preference rules execute.

- **[Relation Aggregates: Stabilize Preferences Using Staged Variables](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-relation-aggregates.md)**


    To improve solver stability and prevent backtracking, stage relation aggregates through local variables and state anchors instead of referencing them directly in preferences.

## Modeling Patterns

- **[Automatically Add a Product: Define as a Separate Constraint](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-add-product.md)**


    To automatically add a product and also set attributes on the product, define these procedures as separate constraints.

- **[Default Quantities: Consolidate Multiple Defaults into a Single Rule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-consolidate-defaults.md)**


    Apply dynamic, overridable default quantities to a single component based on multiple states of a driving attribute, using one derived variable and a single setdefault rule.

- **[Parent Products: Configure Child or Grandchild Products Based on the Parent Product](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-parent-products.md)**


    Use the parent keyword to configure child and grandchild products dynamically based on the parent product.

- **[Virtual Quote Root: Model Cross-Bundle Logic Using a Shared Transaction Parent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-virtual-quote-root.md)**


    For transaction-level rules that span products that have no parent-child relationship, use a virtual quote as a transaction root pattern.

- **[Virtual Root Relationships: Avoid Overlapping Types and Set the Sequence](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-virtual-root-relations.md)**


    When several relationships on a virtual root read from the same source context node, make sure that each relationship accepts a distinct type, and set the sequence of each relationship explicitly.

## Supported Fields and APIs

- **[Pricing Fields: Don't Reference Pricing Fields in CML](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-pricing-fields.md)**


    Pricing fields, such as ListPrice and NetUnitPrice, aren't supported in CML and shouldn't be used in constraint models.

- **[Product Configurator Business API: Include the Attribute Developer Name When Creating or Updating Attributes](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-attribute-name.md)**


    When a constraint model is active, include the attribute developer name in Product Configurator Business API requests that create or update a product attribute.
