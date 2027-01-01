---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb324de26a2b2df7f1a8d0ce5fa5ea23ec1a270ec5f348ba7f84122f39d138de
title: Use Constraint Builder With Constraint Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0800c16ab187a32becb80ee288fda41b0909845c6535f619e8473e02a142bf6a
description: Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.
products:
  - Revenue Cloud
release: "264"
---
# Use Constraint Builder With Constraint Rules Engine

Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Constraint Builder Interfaces

To define a constraint model, you add constraints and rules. The Constraint Builder uses Constraint Modeling Language (CML), the domain-specific language of the Constraint Rules Engine, to represent the constraint model. To work in the Constraint Builder, you can choose between two interfaces:

- In the Visual Builder, use point-and-click tools to define constraints and rules, without needing to work directly with code.
- In the CML Editor, write and edit CML code to define constraints and rules. For more information on CML, see the [Constraint Modeling Language (CML) User Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you enable Constraint Rules Engine in Product Configurator, any rules you created using Business Rules Engine no longer execute. But, you can export rules from Business Rules Engine and convert them to CML code. For more information, see [Define Rules Engine with Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&type=5&language=en_US) and [Convert Rules from Business Rules Engine into CML Code](https://help.salesforce.com/s/articleView?id=ind.product_configurator_convert_bre_rules_to_cml.htm&type=5&language=en_US).

You can work in either of the interfaces. You can also switch between the Visual Builder and the CML Editor as you work. For example, you can define constraints and rules in the Visual Builder, and then view the code in the CML Editor to make additional changes.

## Considerations and Limitations

Keep these limitations and considerations in mind when defining constraint models.

- Each product can belong to only one active constraint model.
- The maximum execution time for constraints is 10 seconds.
- Constraint models don't support datetime attributes.
- Constraint models don't support product variants.
- Constraint Builder only supports unicode letters, numeric characters, and underscores. Using other characters can cause errors.
- In string attribute values, commas may be interpreted as delimiters, and lead to truncation.
- Configurator with Constraint Rules Engine doesn't support decimal quantities. Rules or constraints defined with decimal quantities can't be enforced precisely, and rules that set quantities to decimal values can pass incorrect quantities to downstream processes. For example, rules like "If quantity > 1.5 then..." or "If... then quantity = 1.5" won't be processed accurately.

For information on Product Configurator runtime limits, such as payload size and request timeouts, see [Product Configurator Limits](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_product_configurator_limits.htm&type=5&language=en_US).

- **[Create a Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&release=264.0.0&type=5)**  
    To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.