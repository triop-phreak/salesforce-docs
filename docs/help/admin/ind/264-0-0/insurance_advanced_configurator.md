---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 431b71874f005f7ffc790f36941b11e8a828fa10a4c3bbfd040a261f99ce9763
title: Constraint Rules Engine Adoption for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_advanced_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83981091e5e3a21fb7301677e55c90a81e5820505f48d00ee3fed97785d25fc9
description: Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.
products:
  - Insurance
release: "264"
---
# Constraint Rules Engine Adoption for Insurance

Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions of Revenue Cloud where Product Configurator is enabled</td></tr></tbody></table>

Product Configurator supports two modes for rule execution: Constraint Rules Engine (CRE) and Business Rules Engine (BRE). BRE (Business Rules Engine) executes rule-based logic for simpler validations. CRE (Constraint Rules Engine) evaluates constraint-based models for complex configuration logic across bundles, sibling products, and multi-instance relationships.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note This feature is currently in beta and doesn't not support all production use cases.

This guide shows Insurance admins how to adopt Constraint Rules Engine for quoting. It gives the Insurance-specific setup steps you must follow, explains how CRE affects existing and new quotes, and shows how to build, associate, and test constraint models that enforce insurance business rules. The goal is to give you a complete, Insurance-focused path from setup to a working CRE model that validates Insurance product configurations during quoting.

What's Next

- Review required permissions and how CRE impacts existing quotes.
- Set up CRE by adding fields, updating context, and adjusting procedure plans.
- Learn how to control which rule engine is used and when to switch between CRE and BRE.
- Create and test constraints for insurance products using Constraint Builder.
- Review current limitations and known issues.
- Explore example constraint models for AutoSilver and Medical.

- **[Constraint Rules Engine Permissions](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_permissions.htm&release=264.0.0&type=5)**  
    Assign permissions so that rule designers can create constraint rules and sales reps can use them during quoting.
- **[Understand Impact on Existing Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_impact.htm&release=264.0.0&type=5)**  
    Before you enable Constraint Rules Engine, review how it affects quotes created before and after enablement.
- **[Set Up Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_product_configurator_set_up_advanced_configurator.htm&release=264.0.0&type=5)**  
    Set up the Constraint Rules Engine rule engine by creating the ConstraintEngineNodeStatus custom field on Quote Line Item object, updating the InsuranceContext context definition to map the field, and adjusting your procedure plan definition so that Insurance quotes use Constraint Rules Engine.
- **[Standard Configurator and Advanced Configurator](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_and_standard_configurator.htm&release=264.0.0&type=5)**  
    Product Configurator provides the Business Rules Engine and the Constraint Rules Engine. To use simple product configuration rules, use Standard Configurator. To use large and complex product configuration rules, use Advanced Configurator.
- **[Specify Which Rule Engine to Use](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_specify_rule_engine.htm&release=264.0.0&type=5)**  
    Use the Transaction Type field in a quote to specify the rule engine to use for validating product configurations and executing configuration rules and constraints. Create Transaction Processing Type records based on your requirements, and then specify the default rule engine on the Revenue Settings page to validate product configurations and execute rules and constraints.
- **[Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_constraint_builder.htm&release=264.0.0&type=5)**  
    Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.
- **[Create and Test a Constraint in Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_create_constraint_model.htm&release=264.0.0&type=5)**  
    Create a constraint using the Constraint Builder and test it within the Configurator UI. The example defines constraints for default values based on a selected state and product structure.
- **[Limitations and Known Issues](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_limitations.htm&release=264.0.0&type=5)**  
    Understand the current limitations and known issues when using Constraint Rules Engine for insurance product modeling.
- **[Example Constraints for Insurance Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configuration_usecases.htm&release=264.0.0&type=5)**  
    Explore constraint examples that demonstrate how to model insurance-specific logic using Advanced Configurator.

#### See Also

- [Work With the Product Configurator in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_configurator_work_with_product_configurator.htm&language=en_US)
- [Set Up Configurator With Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_configuration_rules.htm&language=en_US)
- [Set Up Configurator With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&type=5&language=en_US)
- [Specify Which Rules Engine to Use](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&type=5&language=en_US)
- [Business Rules Engine and Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_standard_and_advanced_configurators.htm&language=en_US)
- [Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&language=en_US)
- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US)