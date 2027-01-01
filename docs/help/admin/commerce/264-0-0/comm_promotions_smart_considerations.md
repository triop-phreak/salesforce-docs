---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b61759ea1b2b08b37102df80d344512da2ce9d9089446513e0725429a1b1f24
title: Considerations for Einstein Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_smart_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_smart_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7c2ab1657065c621598f94644234396dbfcd2198ff2608302dfc85780c34d0e
description: To create Einstein Promotions with Einstein Generative AI, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Einstein Promotions

To create Einstein Promotions with Einstein Generative AI, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Einstein Promotions Language and Locale Support

Einstein Promotions supports these languages.

 
| LOCALE | CODE |
| --- | --- |
| English (United Kingdom) | en\_UK |
| English (United States) | en\_US |

## Einstein Promotions Large Language Model Support

Einstein Promotions supports these models.

| MODEL |
| --- |
| Azure OpenAI GPT 3.5 Turbo 16k |

## Einstein Trust Layer Service Support

Einstein Promotions supports these Trust Layer services.

 
| SERVICE | DESCRIPTION |
| --- | --- |
| Dynamic Grounding with Secure Data Retrieval | Full support. Prompts are selected from a list of available prompts. |
| Prompt Defense (System policies and prompt injection detection) | Doesn’t use a prompt engine. Doesn’t have any support for prompt injection detection.. |
| Data Masking | Doesn’t support data masking. No PII data is involved. |
| Toxicity Detection | Full support. |
| Audit and Feedback | Full support. Includes a component to get feedback from users and sends it to the feedback service. |

Ask your Salesforce admin about which Einstein Trust Layer services are enabled in your org and available for Einstein Promotions.

## Einstein Promotions Region Support

Einstein Promotions supports the geo-aware models supported on the Salesforce generative AI platform, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&language=en_US).

## Einstein Promotions and Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities, in either a production or sandbox environment, consumes Einstein Requests and possibly Data 360 credits. To learn more, see [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

## Einstein Promotions Limits

- Maximum words allowed in prompt: 100
- Maximum characters allowed in prompt: 1,000

#### See Also

- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US)
- [Large Langauge Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US)
- [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&type=5&language=en_US)
- [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5&language=en_US)