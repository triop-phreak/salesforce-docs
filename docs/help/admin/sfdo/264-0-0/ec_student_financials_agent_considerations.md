---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5f2e95036af88d93dcb660a4f974c39dd2ec19f4d671309bf780cd4db73800a
title: Student Financials Agent Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_student_financials_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_student_financials_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a79102e36ab5b5afe7c586130b604d3618448fb86689a38129b6cf5c3cdd8dfa
description: To use Student Financials Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Education
release: "264"
---
# Student Financials Agent Considerations

To use Student Financials Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Revenue Cloud Advanced, and Revenue Cloud Billing licenses, and the applicable Agentforce add-on license. For more support, contact your Salesforce account executive.</td></tr></tbody></table>

## Language and Locale Support

Student Financials Agent supports the languages and locales supported on the Salesforce generative AI platform, as described in [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&language=en_US).

## Large Language Model Support

Student Financials Agent supports the models supported on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

## Einstein Trust Layer Service Support

Student Financials Agent supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US). Ask your Salesforce admin about which Einstein Trust Layer services are enabled in your org and available for Student Financials Agent.

## Usage Types Billed by Student Financials Agent

Student Financials Agent uses generative AI to ingest, store, and process data. You’re billed in these categories when you use Student Financials Agent. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org’s usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

   
| Digital Wallet Card | Usage Type | Description | Notes |
| --- | --- | --- | --- |
| Flex Credits | Standard Action | Usage is determined by the number of standard agent actions. See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US). | Applies to authenticated and unauthenticated Student Financials Agent interactions |
| Conversations | Agentforce: ASA Messaging | Usage is calculated based on conversation windows. See [Agentforce Conversations Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&language=en_US&type=5). | Applies to unauthenticated Student Financials Agent interactions |

When you use Student Financials Agent, credits can be consumed in usage types on other consumption cards by related features such as [Agentforce Data Library or Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&language=en_US).