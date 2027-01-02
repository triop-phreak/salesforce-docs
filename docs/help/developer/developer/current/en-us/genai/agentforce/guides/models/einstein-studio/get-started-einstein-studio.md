---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0f5aad39e81663e033fdb1499821d42e6dad7ce07247e4b41095d68688c310
title: Get Started with AI Models
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/models/einstein-studio/get-started-einstein-studio.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-einstein-studio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86bc98074f717d00e9538c8e6c5b7694b19e1f4a3189889d2e20b00f9d6b1a22
products:
  - Agentforce
---
# Get Started with AI Models

With [AI Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_use_ai_models.htm) (formerly Einstein Studio), you can configure foundation models, customize model hyperparameters, and test prompts in a playground environment before deploying a model to production. See [Configure and Test a Model with Model Playground](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_test.htm).

You can also bring your own large language model (BYOLLM) from an LLM provider using your own account. The model is saved to the Model Library in AI Models as a foundation model that you can configure. See [Add a Foundation Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_create.htm) and [Bring Your Own LLM](https://developer.salesforce.com/docs/ai/agentforce/supported-models.md#bring-your-own-llm).

To connect _any_ language model (including custom-built models) to the BYOLLM feature in AI Models, you can use the LLM Open Connector. The [Einstein AI Platform GitHub repository](https://github.com/salesforce/einstein-platform) contains API specifications and example code for the LLM Open Connector.

When you’re familiar with how to configure and manage your models with AI Models, you can access these models using the Models API.

## Access Your Models Programmatically

Access your AI Models generative models with the Models API.

- [Access Models API with REST](https://developer.salesforce.com/docs/ai/agentforce/models-api/access-models-api-with-rest.md)
- [Access Models API with Apex](https://developer.salesforce.com/docs/ai/agentforce/models-api/access-models-api-with-apex.md)
- [Supported Models](https://developer.salesforce.com/docs/ai/agentforce/supported-models.md)
- [Build Lightning Web Components and Flows with Models API](https://developer.salesforce.com/docs/ai/agentforce/models-api/models-api-build-lwc-flow.md)

## See Also

- _Salesforce Help_: [Use AI Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_use_ai_models.htm)
- Einstein AI Platform on GitHub: [LLM Open Connector](https://github.com/salesforce/einstein-platform?tab=readme-ov-file#llm-open-connector)
