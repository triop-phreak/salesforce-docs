---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07bda9a56495a3fd40f410db592119fc391c589b8c62a19dcf63b98e206d3233
title: Variables, Relationships, and Associations in Constraint Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_model_variables_relationships_associations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_model_variables_relationships_associations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ace8eacc807e273cdb03b260e22f018de7d071108312a0de570dc407908a109
description: To define how a constraint model configures products, create variables, relationships, and associations for the constraint model.
products:
  - Revenue Cloud
release: "264"
---
# Variables, Relationships, and Associations in Constraint Models

To define how a constraint model configures products, create variables, relationships, and associations for the constraint model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Constraint models use constraint modeling language (CML) to define variables, relatioships, and associations. For more information on CML, see the [Constraint Modeling Language (CML) User Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm).

## Variables

Variables are the properties or characteristics that you define within a type. Variables can hold different kinds of data, such as strings, numbers, or lists. You can also calculate variables from other values. A variable can be a product attribute, a sales transaction item such as a product on an order, or a sales transaction such as an order or a cart. You can also create a custom variable.

Create a standalone variable and select a data type and a value type to define the variable. For decimal or double data types, select a scale. You can also apply an automatically generated variable and select a reference library and a product to define the variable.

## Relationships

Define a relationship between types to make one type a child of another. The child inherits the constraints and rules that are applied to the parent. For example, to create a type for a laptop bundle that includes a laptop, a mouse, and a keyboard, create relationships to make the laptop, mouse, and keyboard children of the laptop bundle.

In the Import Relationships window, select a reference library and product to see the automatically generated relationships available for the product. To import relationships without the product component group structure from PCM, turn off the Import with Product Component Groups option. Select the product relationships you want to import to make them child types of the selected type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can reference the imported product component groups when you write your constraints. You can also write constraints on items within a product component group so that they apply only at the group level, and not at the bundle level.

## Associations

Assocations are required in constraint models. Create an association to connect a type with a product record. Use associations to connect a constraint model to a product, product classification, or product component group in your product catalog. For example, create an association between a type called laptop and the laptop product in your catalog, so that the constraint model in the type applies to the product in the Configurator.

To create a type association, in the Add Type Association window, select the object category (product, product classification, or product component group), and then select the product record that you want to connect to the type. After you create the type association, the type association data table displays the ID for the type and the associated product record.

![Type association window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_type_association.png)

![Type association data table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_type_association_data_table.png)

With relationship associations, you can connect a relationship of the type you’re modifying to a product or product classification within a bundle in the catalog. In the Add Relationship Association window, select the type relationship (one of the types that has a relationship with the type you're modifying). Then, select a product or product classification from the bundle for the type you’re modifying. After you create a relationship association, the relationship association data table displays the ID for the type relationship and the associated product records.

![Relationship association window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_relationship_association.png)

![Relationship association data table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_relationship_association_data_table.png)