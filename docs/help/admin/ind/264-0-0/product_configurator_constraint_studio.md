---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c130f3bcf8847813d826dd8b4eb66ba9ba5024479a3cd39d77bfaabac100bc35
title: Use Constraint Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b42e7ab9e7d22ca68bf8a126c03a03804a477ff0770191a0e3b9bdb47a00fdb7
description: Constraint Studio is a workspace for defining the constraints and rules that control how your sales reps configure products in quotes and orders. Constraint Studio is built into Product Catalog Management (PCM) and compiles your constraints and rules into a single constraint model, which the Constraint Rules Engine then uses to validate product configurations.
products:
  - Revenue Cloud
release: "264"
---
# Use Constraint Studio

Constraint Studio is a workspace for defining the constraints and rules that control how your sales reps configure products in quotes and orders. Constraint Studio is built into Product Catalog Management (PCM) and compiles your constraints and rules into a single constraint model, which the Constraint Rules Engine then uses to validate product configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

With Constraint Studio, you create constraints and rules directly against the products, product classes, bundles, and attributes that you've already defined in Product Catalog Management (PCM). To set the logic for a single product or bundle, use the Constraints tab on the product details page. To set logic that spans multiple products or bundles, or an entire quote or order, define transaction-scope rules from the PCM app's Home page.

Constraint Studio saves each constraint and rule, and your changes don't affect live configurations until you publish the constraint model. When you publish, Constraint Studio compiles the records you activated into the constraint model, and the constraints and rules take effect the next time a sales rep configures a product.

- **[How Constraint Studio Works](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_how_it_works.htm&release=264.0.0&type=5)**  
    A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.
- **[Rule and Constraint Types in Constraint Studio](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_rule_and_constraint_types.htm&release=264.0.0&type=5)**  
    Constraint Studio provides several rule and constraint types, each of which controls a product configuration in a different way. Review what each type does so you can choose the right one.
- **[Define Constraints for a Simple or Bundled Product](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_constraints.htm&release=264.0.0&type=5)**  
    On the Constraints tab, define the rules and constraints that control how sales reps configure a simple or bundled product, along with the variables, attribute properties, and controls that support them.
- **[Define Transaction-Scope and Group-Scope Rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_transaction_rules.htm&release=264.0.0&type=5)**  
    Define rules that span multiple products, bundles, or product classes across a whole transaction, or that apply to a group of line items within the transaction.
- **[Define Global Constants and Variables](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_global_constants_variables.htm&release=264.0.0&type=5)**  
    Define constants and variables that apply across the entire constraint model, and reuse them in rules and constraints for any product or transaction scope.
- **[Validate and Publish the Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_validate_and_publish.htm&release=264.0.0&type=5)**  
    Review everything defined in the constraint model and publish the model to put your activated rules and constraints into effect.