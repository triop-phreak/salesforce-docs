---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb2646ac9b86b8f37b1d5b1cd38bd91738e4c8caf534f89d6a4284da98f728fe
title: Configure and Test a Model in Model Playground
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_foundation_models_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 433eb6f2a6c5e9a138165798b79e07a906f9a2e058070aa29c88ff3873ab7a65
description: Create, edit, and evaluate your model configuration in Model Playground without the need for setup or specialized technical expertise. Model Playground uses a trust layer, which ensures data privacy and security.
products:
  - Data 360
release: "264"
---
# Configure and Test a Model in Model Playground

Create, edit, and evaluate your model configuration in Model Playground without the need for setup or specialized technical expertise. Model Playground uses a trust layer, which ensures data privacy and security.

- **[Create a Model Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_configure.htm&release=264.0.0&type=5)**  
    After you add a foundation model, you can create an associated model configuration for a specific use case.
- **[Data Masking](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_data_masking.htm&release=264.0.0&type=5)**  
    Data masking settings in your Salesforce org and Model Playground determine the privacy of sensitive information and how that data is surfaced in a prompt response. Org-level settings are enabled by default.
- **[Edit a Model Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_configured_edit.htm&release=264.0.0&type=5)**  
    Try different prompts and adjust your hyperparameters to evaluate how well the model responds to your prompts. However, if your model is already associated with prompts, create a new model instead. Updating model settings can affect the performance of associated prompts.
- **[Test Your Prompt](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_configured_prompts.htm&release=264.0.0&type=5)**  
    Before you put a model into production, test it using prompts in Model Playground to evaluate the generated responses based on your model’s hyperparameter settings.
- **[Create a Prompt Template](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models_prompt_templates.htm&release=264.0.0&type=5)**  
    If you're satisfied with your model's response to one or more test prompts in Model Playground, create your prompt templates.

#### See Also

- [_Salesforce Help_: Set Up Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5&language=en_US)