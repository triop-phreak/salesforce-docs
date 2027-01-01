---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2dfc689521338a73da2692f1e8184cc2d303fccb888efcaaf8a68827abf4ff2
title: Supported Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0026d4d84bda967ec3a52efe23debf6ec130a73d6d34c3b4f4e9c5338bd06f1
description: Learn about support for new large language models (LLMs) for embedded features, such as Prompt Builder. Also, stay up-to-date with model deprecations and reroute dates.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Supported Models

Learn about support for new large language models (LLMs) for embedded features, such as Prompt Builder. Also, stay up-to-date with model deprecations and reroute dates.

- **[Prepare for Claude 3.7 Sonnet Reroute Date](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_claude_3_7_sonnet_reroute.htm&release=260&type=5)**  
    Claude 3.7 Sonnet is deprecated on Amazon Bedrock (Anthropic). Claude 3.7 Sonnet model requests will be rerouted to Claude Sonnet 4.5 on February 26, 2026. We recommend that you test your prompts and apps with the new model in Prompt Builder and Einstein Studio as soon as possible, because expected responses can change.
- **[Prepare for Claude 3 Haiku Reroute Date](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_claude_3_haiku_reroute.htm&release=260&type=5)**  
    Claude 3 Haiku is deprecated on Amazon Bedrock (Anthropic). Claude 3 Haiku model requests will be rerouted to Claude Haiku 4.5 on February 26, 2026. We recommend that you test your prompts and apps with the new model in Prompt Builder and Einstein Studio as soon as possible, because expected responses can change.
- **[Prepare for Gemini 2.0 Flash and 2.0 Flash Lite Reroute Date](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gemini_2_flash_reroute.htm&release=260&type=5)**  
    Gemini 2.0 Flash and Gemini 2.0 Flash Lite are deprecated on Vertex AI (Google). Gemini 2.0 Flash and Gemini 2.0 Flash Lite model requests will be rerouted to Gemini 2.5 Flash and Gemini 2.5 Flash Lite respectively on February 20, 2026. We recommend that you test your prompts and apps with the new models in Prompt Builder and Einstein Studio as soon as possible, because expected responses can change.
- **[Use NVIDIA Nemotron 3 Nano 30B on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_nvidia_nemotron3_nano.htm&release=260&type=5)**  
    We added support for NVIDIA Nemotron 3 Nano 30B as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use Gemini 3.1 Pro on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gemini_3_1_pro.htm&release=260&type=5)**  
    We added support for Gemini 3.1 Pro as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Gemini 3 Pro (Beta) Is Retiring](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gemini_3_pro_retiring.htm&release=260&type=5)**  
    This preview model from Google is retiring. Since Gemini 3 Pro was in Beta and will never be generally available, the model is retiring and will not be automatically rerouted. We recommend that you migrate your applications away from Gemini 3 Pro (Beta) as soon as possible. During migration, update and test each part of your application with the replacement model that we recommend, which is Gemini 3.1 Pro (Beta).
- **[GPT 5.1, GPT 5.2, and Claude Opus 4.5 Are Generally Available](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_beta_to_ga.htm&release=260&type=5)**  
    These models were previously available as beta models. They're now ready for use in production. You can use these models in any supported feature, such as in a prompt template.
- **[Use Gemini 3.1 Flash Lite on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gemini_3_1_flash_lite.htm&release=260&type=5)**  
    We added support for Gemini 3.1 Flash Lite as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use GPT 5.4 on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gpt_5_4.htm&release=260&type=5)**  
    We added support for GPT 5.4 as a beta model. This geo-aware model uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use Claude Sonnet 4.6 on the Einstein Platform](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_claude_sonnet_4_6.htm&release=260&type=5)**  
    Claude Sonnet 4.6 is generally available. Use this model in any supported feature, such as in a prompt template.
- **[Einstein Studio Is Now AI Models](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_ai_models.htm&release=260&type=5)**  
    Einstein Studio is now called AI Models in Data 360. During this transition, you may see a mix of the new and previous terms in our documentation and UI.
- **[Understand the Tokens Per Minute Model Limit](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_tpm_limit.htm&release=260&type=5)**  
    For service protection, there's a new tokens per minute (TPM) limit per org for each model. We measure an org's model usage against the sum of input and output tokens in one minute. If the TPM limit for a model is exceeded, an error is returned.
- **[Use GPT 5.4 on the Einstein Platform](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gpt_5_4_ga.htm&release=260&type=5)**  
    GPT 5.4 is generally available. It was available as a beta model earlier in Spring ’26. This geo-aware model uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI. Use this model in any supported feature, such as in a prompt template.
- **[Use Claude Opus 4.6 on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_claude_opus_4_6.htm&release=260&type=5)**  
    We added support for Claude Opus 4.6 as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use Claude Opus 4.7 on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_claude_opus_4_7.htm&release=260&type=5)**  
    We added support for Claude Opus 4.7 as a beta model. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use GPT 5.4 Mini on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gpt_5_4_mini.htm&release=260&type=5)**  
    We added support for GPT 5.4 Mini as a beta model. This geo-aware model uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.
- **[Use GPT 5.5 on the Einstein Platform (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_gpt_5_5.htm&release=260&type=5)**  
    We added support for GPT 5.5 as a beta model. This geo-aware model uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI. To use a beta model, you must first turn on beta generative AI models in the Einstein Setup page. After you turn on beta generative AI models, you can use this model in any supported feature, such as in a prompt template.