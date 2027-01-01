---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67680cd67fc4b66f07bf86be1a7827868854027dac092e91f2bf93979cc7f05e
title: Rules and Constraints in Configurator With Constraint Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_advanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_advanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fadc791ab64924941d5c6c94bf96a978e2bb03096e366b1054195de56cfacb12
description: To create configuration rules and constraints that can validate large and complex product configurations, use Constraint Rules Engine.
products:
  - Revenue Cloud
release: "264"
---
# Rules and Constraints in Configurator With Constraint Rules Engine

To create configuration rules and constraints that can validate large and complex product configurations, use Constraint Rules Engine.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Constraint Rules Engine services aren’t available in Government Cloud. For more information, contact your Salesforce account executive.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- **[Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&release=264.0.0&type=5)**  
    Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.
- **[Use Constraint Studio](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio.htm&release=264.0.0&type=5)**  
    Constraint Studio is a workspace for defining the constraints and rules that control how your sales reps configure products in quotes and orders. Constraint Studio is built into Product Catalog Management (PCM) and compiles your constraints and rules into a single constraint model, which the Constraint Rules Engine then uses to validate product configurations.
- **[Consolidation Strategies for Large Catalogs](https://help.salesforce.com/s/articleView?id=ind.product_configurator_model_large_catalogs.htm&release=264.0.0&type=5)**  
    When you model a large or complex catalog, decide whether to use a single constraint model for many products or several models with distinct product sets. Your choice affects performance, maintainability, and how teams share ownership.
- **[Convert Rules from Business Rules Engine into CML Code](https://help.salesforce.com/s/articleView?id=ind.product_configurator_convert_bre_rules_to_cml.htm&release=264.0.0&type=5)**  
    Export rules from Business Rules Engine, then convert them to CML code and import them into Constraint Rules Engine.
- **[Sync Constraint Models with Product Definitions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_sync_cml_and_pcm.htm&release=264.0.0&type=5)**  
    Sync product definition changes from Product Catalog Management (PCM) to the constraint modeling language (CML) for a constraint model, to make sure that the CML reflects the latest product definition.
- **[Run Rules with the Run Config Rules Action](https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_to_run_rules.htm&release=264.0.0&type=5)**  
    Use the Run Config Rules invocable action to run Hide/Disable, Message, and Recommend rules.

#### See Also

- [Set Up Context Definitions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_context_definitions.htm&release=264.0.0&type=5 "Update the extended SalesTransactionContext context definition and set up a custom asset context definition.")