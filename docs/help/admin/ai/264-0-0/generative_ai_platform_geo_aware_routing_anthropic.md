---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a24e7a0d440737b1b90c0d91a1bb11ecfae04b5ab816e1364d8cd7da0397a67
title: Geo-Aware Routing for Anthropic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_platform_geo_aware_routing_anthropic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_anthropic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca05569acb493490ad41fe69c88df6557777f9839dff826fd01afd510d524374
description: LLM requests for Anthropic on AWS Bedrock are routed to the nearest AWS data center where a model endpoint is available.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Geo-Aware Routing for Anthropic

LLM requests for Anthropic on AWS Bedrock are routed to the nearest AWS data center where a model endpoint is available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Inference Profiles

Some models are accessible in particular AWS Regions only as a cross-region inference profile. Cross-region inference requests are kept within the AWS regions that are part of the geography where the request originates. For example, a request made within the United States to Claude Haiku 4.5 is kept within the AWS Regions in the United States.

For more information, see Amazon Bedrock documentation:

- [Models at a glance](https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html)
- [Supported Regions and models for inference profiles](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html)

## Claude Haiku 4.5 Routing

This table shows geo-aware routing for Claude Haiku 4.5 requests. The columns are:

- **Salesforce Org Region**: The region where a Salesforce org is hosted
- **AWS Inference Profile**: The AWS cross-region inference profile used to service requests

 
| Salesforce Org Region | AWS Inference Profile |
| --- | --- |
| Australia | au.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Brazil | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Canada | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| France | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Germany | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| India | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Indonesia | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Italy | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Japan | jp.anthropic.claude-haiku-4-5-20251001-v1:0 |
| South Korea | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Singapore | us.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Sweden | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| Switzerland | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| United Kingdom | eu.anthropic.claude-haiku-4-5-20251001-v1:0 |
| United States | us.anthropic.claude-haiku-4-5-20251001-v1:0 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The geo-aware routing rules are different for other Anthropic models. To find information about the inference profiles used by other models, see [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&release=264.0.0&type=5 "Understand supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Identify the Salesforce-managed models that are available out of the box. Learn how you can bring your own model (BYOLLM) by using AI Models (formerly Einstein Studio).").

#### See Also

- [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&release=264.0.0&type=5 "The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.")