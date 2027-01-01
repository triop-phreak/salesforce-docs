---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3bd325cfac905a7d2c7e46055a1edfc45e4c4c43fdc7ffd43acf296b59848cb
title: Change LLM Configurations in Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_changing_llm_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_changing_llm_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9fff005a0b24b7e7622506a43ce0a01457bc0642e979de48e0d276fe0cef186
description: Select and optionally modify an LLM configuration for generating outputs in Prompt Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Change LLM Configurations in Prompt Templates

Select and optionally modify an LLM configuration for generating outputs in Prompt Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

One of the most powerful features of Prompt Builder is the ability to change the LLM configuration with only a few clicks.

## Standard and Customer LLM Configurations

LLM configurations in Prompt Builder are classified as either standard or custom. Standard configurations come included with Prompt Builder. Custom configurations are brought in via BYO-LLM. Additionally, if you modify a standard configuration, the changed configuration is saved as a custom configuration.

## Versions and LLM Configurations

Each version of a prompt template can contain a different model configuration. Only the configuration model in the activated version is used.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Activating a template version makes it immutable. Even if deactivated, any version that was ever active remains immutable. To edit such a template, save it as a new version. See [Use Multiple Versions of a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_use_multiple_versions.htm&release=264.0.0&type=5 "Create and use multiple versions of prompt templates in Prompt Builder to compare prompt constructions and their responses.").

## View a Model

The **View this model** link in the Model section of the Template Settings panel opens the AI Models (formerly Einstein Studio) model page for the selected model. On this page, make any changes to the model before continuing to draft your prompt template in Prompt Builder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Users need the Data Cloud Admin permissions to see and use the **View this model** link in the Template Settings panel. Without these permissions, users can’t access Model Configuration within AI Models.

## Replace a Hidden Model

An LLM configuration can be hidden in AI Models. A prompt template that uses a hidden model continues to run as before. However, it’s recommended that you replace the hidden model with an available one. If you open a prompt template that uses an unavailable model, Prompt Builder has you select a different model in the Models field before you can save your changes as a new version.

#### See Also

- [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&release=264.0.0&type=5 "Understand supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Identify the Salesforce-managed models that are available out of the box. Learn how you can bring your own model (BYOLLM) by using AI Models (formerly Einstein Studio).")