---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3dde08e71baf32216eb7225bbc1a4557bea6e04e7573a0c9f463633435a9c81
title: Geo-Aware LLM Request Routing on the Einstein Generative AI Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_platform_geo_aware_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fbe42a5a9c1151e8f509ce03912f177fc26f9ae8f64a91787f86d0b14531492
description: The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Geo-Aware LLM Request Routing on the Einstein Generative AI Platform

The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Supported Models

Geo-aware routing is available to these models, provided that the models are available in the relevant regions.

- OpenAI models (such as GPT-4 Omni). These geo-aware models use OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI. See [Geo-Aware Routing for OpenAI and Azure OpenAI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_openai.htm&release=264.0.0&type=5 "A geo-aware model, such as GPT 4.1, uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI.").
- Anthropic models (hosted on Amazon Bedrock)
- Gemini models (hosted on Vertex AI)

## Availability

Geo-aware routing is available to:

- AI agents
- Salesforce applications and features that use OpenAI, Anthropic, and Gemini models through the Einstein generative AI platform
- Customers who use OpenAI, Anthropic, and Gemini models through [Models API](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api.html) or Prompt Builder.

To find out whether geo-aware routing is enabled for any specific Salesforce AI feature, refer to its documentation or contact your Salesforce account executive.

## Proximity and Routing

Proximity to the nearest LLM server is determined by the region in which your Einstein generative AI platform instance is located. If you enabled the Einstein generative AI platform on or after June 13, 2024, then your Einstein generative AI platform region is the same as your Data 360 region ([Data 360: Data Center Locations)](https://help.salesforce.com/s/articleView?id=000396455&type=1&language=en_US). Otherwise, contact your Salesforce account executive to learn where it’s provisioned.

## In-Region Model Requests

When a request fails to process in your designated region, the default behavior for models is to automatically re-route the request to another region to avoid returning an error. You can change this behavior in your org for some models by turning on “Enable In-Region Model Requests Only” from Einstein Setup.

For Anthropic and GPT models, this setting entirely disables region fallback. Requests fail if they can’t be processed in the designated region.

## Routing in the Models API

If you use the Einstein generative AI platform directly through Models API, we recommend that you use model API names for geo-aware models.

## Feedback and Audit

To view where your LLM requests are being routed to, refer to [Feedback and Audit features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&release=264.0.0&type=5 "Collect and store Einstein generative AI audit and feedback data in Data 360 and enhance your generative AI applications with feedback analytics, prompt adjustments, and Einstein Trust Layer functionality such as data masking and toxicity detection.").

## Feature-specific Support

To track whether an Einstein feature supports geo-aware LLM request routing, see the feature's documentation.

- **[Geo-Aware Routing for OpenAI and Azure OpenAI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_openai.htm&release=264.0.0&type=5)**  
    A geo-aware model, such as GPT 4.1, uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI.
- **[Geo-Aware Routing for Anthropic](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_anthropic.htm&release=264.0.0&type=5)**  
    LLM requests for Anthropic on AWS Bedrock are routed to the nearest AWS data center where a model endpoint is available.
- **[Geo-Aware Routing for Gemini](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_gemini.htm&release=264.0.0&type=5)**  
    LLM requests for Gemini are routed to a Vertex AI (Google) model endpoint.

#### See Also

- [_External_: Salesforce Infrastructure and Sub-processors](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf)