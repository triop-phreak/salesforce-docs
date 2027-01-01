---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5af01ebfda13cd0218cd9041222b08aadbe6d47d16a50981db2897ef9092fba
title: Geo-Aware Routing for Gemini
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_platform_geo_aware_routing_gemini.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_gemini.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ae607896c9b0756aba9488aa3fc66f6b61a928e821034e62c65c1c8ac108040
description: LLM requests for Gemini are routed to a Vertex AI (Google) model endpoint.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Geo-Aware Routing for Gemini

LLM requests for Gemini are routed to a Vertex AI (Google) model endpoint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Gemini 3.5 Flash Routing

This table shows geo-aware routing for Gemini 3.5 Flash requests. The columns are:

- **Salesforce Org Region**: The region where a Salesforce org is hosted
- **Model Endpoint Region**: The region for the Gemini endpoint used to service requests

 
| Salesforce Org Region | Model Endpoint Region |
| --- | --- |
| Australia | United States |
| Brazil | United States |
| Canada | United States |
| France | Netherlands |
| Germany | Netherlands |
| India | India |
| Indonesia | United States |
| Italy | Netherlands |
| Japan | Japan |
| South Korea | United States |
| Singapore | Singapore |
| Sweden | Netherlands |
| Switzerland | Netherlands |
| United Kingdom | Netherlands |
| United States | United States |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The geo-aware routing rules are different for other Gemini models. To find information about the model endpoints used by other models, see [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&release=264.0.0&type=5 "Understand supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Identify the Salesforce-managed models that are available out of the box. Learn how you can bring your own model (BYOLLM) by using AI Models (formerly Einstein Studio).").

#### See Also

- [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&release=264.0.0&type=5 "The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.")