---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bebbc0c2afbc3e5819e3644709822812ab85fed350b891371bb1eb749d8472
title: Models API Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/models/models-api/models-api.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/models-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff4aa2d7d3ad9098a4f2f4cb026d3906fe60dc20056838d57341a824af2d0d0e
products:
  - Agentforce
---
# Models API Developer Guide

The Models API provides Apex classes and REST endpoints that connect your application to large language models (LLMs) from Salesforce partners, including Anthropic, Google, and OpenAI. You can use any Salesforce-enabled model that can be configured in [AI Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_use_ai_models.htm). To customize model hyperparameters, create a custom-configured model in AI Models and then use that configured model with the Models API.

**note:** All Models API requests are subject to Salesforce’s usage and billing rates for Einstein Requests. See [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm) and the [Rate Card for Einstein Requests](https://www.salesforce.com/products/einstein/skus/).

For a list of API names and other details about specific models, see [Supported Models](https://developer.salesforce.com/docs/ai/agentforce/supported-models.md).

All calls to the Models API go through the [Einstein Trust Layer](https://developer.salesforce.com/docs/ai/trust.md).

**note:** Both first-generation (1GP) and second-generation (2GP) managed packages can use the Models API. See [First-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/sharing_apps.htm) and [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm).

## Key Capabilities

The Models API has generative and predictive capabilities. Generative capabilities are available as Apex methods or REST endpoints, depending on which version of the API you choose. Predictive capabilities are available only as REST endpoints.

### Generative Capabilities

Generate chat responses, embeddings, and submit feedback on generated content. See [Capabilities](https://developer.salesforce.com/docs/ai/agentforce/guide/generate-with-models-api.md#capabilities) in _Generate with Models API_.

### Predictive Capabilities

Run predictive models that you build with AI Models in Data 360 to classify inputs and predict numeric values. See [Capabilities](https://developer.salesforce.com/docs/ai/agentforce/guide/predict-with-models-api.md#capabilities) in _Predict with Models API_.

## Next Steps

To learn how to use the Models API to unlock these capabilities, see our Apex and REST access guides. The Apex classes are great for developing solutions directly in your org. You can also use the Apex classes to build out Lightning web components. The REST API can be used from your existing implementation wherever it resides.

- [Access Models API with Apex](https://developer.salesforce.com/docs/ai/agentforce/guide/access-models-api-with-apex.md)
- [Access Models API with REST](https://developer.salesforce.com/docs/ai/agentforce/guide/access-models-api-with-rest.md)
- [Access Predictive Endpoints with REST](https://developer.salesforce.com/docs/ai/agentforce/guide/access-predictive-endpoints-with-rest.md)
- [Postman collection for Models REST API](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/collection/12721794-582bb775-b99d-46d8-88cf-df0d3a341040)
- [Build Lightning Web Components and Flows with Models API](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api-build-lwc-flow.md)
- _Trailhead_: [Get Started with the Models API](https://trailhead.salesforce.com/content/learn/modules/get-started-with-einstein-models-api)
