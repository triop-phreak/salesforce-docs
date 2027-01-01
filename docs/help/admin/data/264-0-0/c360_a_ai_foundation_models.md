---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d45bbf7bbb738f93adc9a26d834d4835f42af6cd42fbb67aaae4c23e0314d37c
title: Bring Your Own Large Language Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_foundation_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5a41c5da70b0bb8edf32713243d71a72e29772a8fc77829763fc8a57ec6f3b0
description: The Bring Your Own Large Language Model (BYOLLM) capability enables you to add a foundation model hosted on an external platform and connect it with AI Models (formerly Einstein Studio). You can use the foundation model to create a model configuration to power your generative AI. Evaluate the model’s response to your prompts in Model Playground with different settings before you deploy the model to production.
products:
  - Data 360
release: "264"
---
# Bring Your Own Large Language Model

The Bring Your Own Large Language Model (BYOLLM) capability enables you to add a foundation model hosted on an external platform and connect it with AI Models (formerly Einstein Studio). You can use the foundation model to create a model configuration to power your generative AI. Evaluate the model’s response to your prompts in Model Playground with different settings before you deploy the model to production.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Einstein generative AI is available in Lightning Experience. Setup for Einstein generative AI is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, or Einstein for Service add-on. To purchase the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on, contact your Salesforce account executive.</td></tr></tbody></table>

![Einstein Trust Layer diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/trust_layer_full.png)

- **[Add a Foundation Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_create.htm&release=264.0.0&type=5)**  
    Adding a foundation model in AI Models (formerly Einstein Studio) establishes an endpoint connection between the external model provider and Salesforce. After you connect the model, create a new model configuration and evaluate your model’s response to custom prompts.
- **[Edit or Delete a Foundation Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_edit_delete.htm&release=264.0.0&type=5)**  
    You can edit most of your foundation model settings as long as the model isn’t a source for other models. If it’s used as a source, you must first delete all associated model configurations. You can delete a foundation model if it’s no longer needed.
- **[Monitor Model Activity](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_configured_monitor.htm&release=264.0.0&type=5)**  
    View your model inference use and errors in a dashboard. Use important indicators to help you track, adjust, and improve model performance.

#### See Also

- [_Salesforce Help_: Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
- [_Salesforce Developers_: Supported Models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html)
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)
- [_Knowledge Article_: Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US)