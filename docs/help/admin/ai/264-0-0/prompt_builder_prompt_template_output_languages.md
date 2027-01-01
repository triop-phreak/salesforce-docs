---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75052047d90e8dad58ca76a2082d07106ac0a249fb4c3e4bf79f8cbe41a90ca9
title: Prompt Template Output Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_prompt_template_output_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_prompt_template_output_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e27549b562b588fa79152e77ea77412f9971560b33bfec86b2374b00b980ff9
description: You can configure the languages that a prompt template can use in its output. Languages that you select appear in the Preview Language picklist in the Prompt Builder workspace.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Prompt Template Output Languages

You can configure the languages that a prompt template can use in its output. Languages that you select appear in the Preview Language picklist in the Prompt Builder workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

Prompt templates use any language that Prompt Builder [offers](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&type=5&language=en_US). [Supported languages](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5&language=en_US) are integrated with the Einstein Trust Layer and can use its data masking and toxicity scoring features.

Deselect languages in Allowed Response Languages to make them unavailable in a prompt template. Prompt responses default to the user’s language, or to English if the Preview or response language isn’t configured. To request a specific language, specify the outputLanguage parameter in your request.

You can also use other languages, but the trust layer features might not be available for these languages, and the responses might not be optimized for business-appropriate phrasing. To enable these languages, turn on Global Language Support from Einstein Setup.

Large Language Models generally don’t have official support for specific response languages, and some may not perform well for all global languages. Be sure to test your selected model with your desired response language to deliver properly localized responses.

#### See Also

- [Supported Languages in Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&type=5&language=en_US)
- [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&release=264.0.0&type=5 "The Einstein Trust Layer detects and masks sensitive data such as personally identifiable information (PII) for multiple regions and languages.")