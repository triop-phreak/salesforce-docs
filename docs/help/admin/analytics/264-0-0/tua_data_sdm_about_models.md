---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42c4fdee19f415a69279463b9b972f637c229c57d3407a4cb4de0120a45ef7a1
title: Semantic Models in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_about_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c8d53a9c68830811e4281fb577a739fad072ac9e012e58e1f2c15ad1416fd69
description: With semantic models, your data becomes unified into a single source of truth, accessible throughout Salesforce. Semantic models provide a way for your data to be interpreted consistently across Salesforce by mapping it to standardized business terms and logic. Semantic models are first-class Salesforce metadata, so they’re available throughout Data 360 to power analytics and data-driven experiences.
products:
  - Tableau Next
release: "264"
---
# Semantic Models in Tableau Next

With semantic models, your data becomes unified into a single source of truth, accessible throughout Salesforce. Semantic models provide a way for your data to be interpreted consistently across Salesforce by mapping it to standardized business terms and logic. Semantic models are first-class Salesforce metadata, so they’re available throughout Data 360 to power analytics and data-driven experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

You can create semantic models from scratch, or you can build them off of an existing semantic model. Either way, once you have a semantic model, you can customize it to suit your specific needs. For example, you can rename fields, override relationship definitions, or even create your own metrics.

Semantic models also include a query generator, which allows you to leverage your data to answer key business questions. The query generator sends customizable semantic queries based on your semantic models, so you can get the insights you need quickly and easily.

When you create a semantic model, relationships that were mapped between data model objects (DMOs) in Data 360 are included. This includes relationships that were previously created between objects outside the Semantic Model Builder. Relationships that create circular relationships (relationships that reference the same object multiple times) are removed.

There are two ways to add semantic models in Tableau Next. You can either create a new semantic model, or select a semantic model based on an existing asset.

You can also create semantic models directly in Data 360. For more information, see [Create a Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&language=en_US).

You can also use the Tableau Semantics connector for Tableau Desktop and Cloud to connect and use semantic models in Data 360 just like you can in Tableau Next. For more information, see [Salesforce Help: Tableau Semantics Connector](https://help.tableau.com/current/pro/desktop/en-us/examples_tableau_semantics.htm).

- **[Add Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_add_models.htm&release=264.0.0&type=5)**  
    Within Tableau Next, create a new semantic model from an existing asset.
- **[Create and Refine Semantic Models with Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler.htm&release=264.0.0&type=5)**  
    Build and fine-tune semantic models faster by describing your analytic goals directly to Semantic Modeling in your workspace. It translates your natural language requirements into fully mapped semantic models and helps refine existing ones. The tool automatically scans your active workspaces to find relevant data objects, create relationships, and generates calculated field formulas. This accelerates your time to insights and removes traditional friction, helping both experienced modelers and less expert users build and refine semantic models without manual configuration. Plus, you can review and adjust all selected data objects and formulas before generating the semantic model.
- **[Accelerate Semantic Model Creation with Marketplace Templates](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_use_marketplace.htm&release=264.0.0&type=5)**  
    When developing semantic models to unify and make sense of your enterprise data, you can build a model entirely from scratch or use a pre-configured template. Tableau Next Marketplace semantic model templates are designed to accelerate your development process.
- **[Create a Calculated Field with Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm&release=264.0.0&type=5)**  
    You can use Einstein to easily and effectively create calculated fields within Tableau Next.