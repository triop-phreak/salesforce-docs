---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8172c99e9a90cd029ec7c590a64916b1685ec7c82f689449f24583476eac71b
title: Get Started with Models
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/models/models-get-started.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/models-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 058c89617a0f238d687f506c2e3e3dc57be91dcbc980fe407b9bb39239af702e
products:
  - Agentforce
---
# Get Started with Models

The Einstein platform provides you with powerful tools to configure and use large language models (LLMs). Quickly get started with generative AI features by using Salesforce-managed models, which are enabled by default to speed up the configuration process. The Models API allows you to access different models from your apps.

To override an agent's or subagent's default model, see [Specify Different Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/agentforce/agent-script/ascript-model.md).

| Feature or API                                                                                              | Description                                                                                                              | Configure Models | Use Models | Build Custom Solutions |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------- | ---------- | ---------------------- |
| [AI Models](https://developer.salesforce.com/docs/ai/agentforce/guide/einstein-studio/get-started-einstein-studio.md)                                               | Configure and test AI models                                                                                             | Yes              |            |                        |
| [BYOLLM](https://developer.salesforce.com/docs/ai/agentforce/guide/supported-models.md#bring-your-own-llm)                                                          | Connect external OpenAI, Azure, Vertex, or Bedrock models to AI Models                                                   | Yes              |            | Yes                    |
| [LLM Open Connector](https://github.com/salesforce/einstein-platform?tab=readme-ov-file#llm-open-connector) | Host and connect _any_ custom-built models to AI Models                                                                  | Yes              |            | Yes                    |
| [Models API](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api/models-api.md)                                                                    | Generate text, conversations, and embeddings via Apex and REST; access any AI Models LLM; run predictive models via REST |                  | Yes        | Yes                    |

## Set Up and Configure Your Models

With AI Models, configure Salesforce-managed models and test prompts in a playground environment before using a model in production.

You can also bring your own large language model (BYOLLM) from an LLM provider using your own account. The model is saved to the Model Library in AI Models as a foundation model that you can configure.

To connect _any_ language model (including custom-built models) to the BYOLLM feature in AI Models, you can use the LLM Open Connector API specification.

- [Get Started with AI Models](https://developer.salesforce.com/docs/ai/agentforce/guide/einstein-studio/get-started-einstein-studio.md)
- [Salesforce-Managed Models](https://developer.salesforce.com/docs/ai/agentforce/guide/supported-models.md#salesforce-managed-models)
- [Bring Your Own LLM](https://developer.salesforce.com/docs/ai/agentforce/guide/supported-models.md#bring-your-own-llm)
- _Salesforce Help_: [Add a Foundation Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_create.htm)
- _GitHub_: [LLM Open Connector](https://github.com/salesforce/einstein-platform?tab=readme-ov-file#llm-open-connector)

## Use Models API

Use the Models API to generate text, conversations, or embedding vectors. The Models API provides Apex classes and REST endpoints that connect your application to LLMs from Salesforce partners, including Anthropic, Google, and OpenAI. The Models API also provides REST endpoints for running predictive models that you build in AI Models.

See [Models API Developer Guide](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api/models-api.md).

## See Also

- [Get Started with Prompt Builder](https://developer.salesforce.com/docs/ai/agentforce/prompt-builder/get-started-prompt-builder.md)
- _Salesforce Help_: [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm)
- _Salesforce Help_: [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm)
