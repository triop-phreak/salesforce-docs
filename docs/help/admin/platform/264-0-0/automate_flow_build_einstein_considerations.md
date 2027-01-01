---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f30b001ee0beb668f17e0304cc5ec9e68ef54fb53f43342bd162da74161e81c
title: Considerations for AI-Drafted Flows and Formulas (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_einstein_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fa1d6f788d94584f2edd906741388799eea74ff8a68aef3417816bf2288860d
description: Supported functionality, usage requirements, and important limitations when using AI to draft flows and formulas.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for AI-Drafted Flows and Formulas (Beta)

Supported functionality, usage requirements, and important limitations when using AI to draft flows and formulas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

## AI-Drafted Flows and Formulas Language and Locale Support

Flow and formula drafting with AI supports English in this locale.

 
| Locale | Code |
| --- | --- |
| English (United States) | en\_US |

## AI-Drafted Flows and Formulas Large Language Model Support

Flow and formula drafting with AI supports the models on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US) and the CodeGen model.

## AI Trust Layer Service Support

Flows and formulas created by AI support the Dynamic Grounding with Secure Data Retrieval Trust Layer service.

## AI-Drafted Flows and Formulas Region Support

Flow and formula creation with AI doesn't support geo-aware LLM request routing, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&language=en_US).

## AI Usage and Billing

Building and managing flows with AI in Flow Builder is available for standard use at no additional cost in beta. To help ensure platform stability and fair access for all customers, high-volume usage is subject to future fair use policies. Salesforce will provide at least thirty (30) days' advance notice before introducing any usage limits or consumption pricing for high-volume usage.

## Personally Identifiable Information (PII) Masking

PII masking is disabled for calls that the AI agent in Flow Builder makes to the LLM Gateway. Prompts that AI sends to the LLM aren't masked for personally identifiable information.

## Sandbox Availability

In newly created sandboxes, it can take up to 24 hours before you can use AI in Flow Builder.

#### See Also

- [Draft, Edit, and Summarize Flows with AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_let_einstein_help_you_build_flows.htm&release=264.0.0&type=5 "Describe what you want to automate, and AI works with you in a conversation to plan and draft a flow, edit an existing flow, or summarize a flow or element.")
- [_Salesforce Help_: About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Draft a Flow with AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_build_a_flow_with_einstein.htm&release=264.0.0&type=5 "Describe the flow that you want, and AI asks questions to fill in the gaps, shows you an implementation plan, and builds the flow on the canvas after you approve the plan.")