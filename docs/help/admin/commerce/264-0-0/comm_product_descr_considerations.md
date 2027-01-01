---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7befc670f2499a92400180267d89b3bf0a5e07543087bb1844741e663b5cc42a
title: Considerations for Einstein Product Descriptions and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_descr_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_descr_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41faa1b83acdfea1007ef91848e73d0adf0eb87049aa0e7d134da81067335f06
description: To enhance product fields and descriptions with Einstein Generative AI, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Einstein Product Descriptions and Fields

To enhance product fields and descriptions with Einstein Generative AI, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Product Descriptions and Fields Language and Locale Support

Product Descriptions and Fields supports these languages.

 
| LOCALE | CODE |
| --- | --- |
| English (United Kingdom) | en\_UK |
| English (United States) | en\_US |

## Product Descriptions and Fields Large Language Model Support

Product Descriptions and Fields supports the models supported on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

## Einstein Trust Layer Service Support

Product Descriptions and Fields supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US). Ask your Salesforce admin about which Einstein Trust Layer services are enabled in your org and available for Product Descriptions and Fields.

## Product Descriptions and Fields Region Support

Product Descriptions and Fields supports the geo-aware models supported on the Salesforce generative AI platform, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&language=en_US).

## Product Descriptions and Fields and Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities, in either a production or sandbox environment, consumes Einstein Requests and possibly Data 360 credits. To learn more, see [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

## Other Considerations

- You can use only the text data type for Product Descriptions and Fields.
- The language for the prompt input is English. If your org has other languages enabled, the user can select which languages they want the response to be returned.

#### See Also

- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US)
- [Large Langauge Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US)
- [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&type=5&language=en_US)
- [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5&language=en_US)