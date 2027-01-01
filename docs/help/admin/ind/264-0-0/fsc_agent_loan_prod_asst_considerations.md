---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f990cef6daa0a42eb92c53ed3e313882932b156f9a64cd410f637c698fd8b20
title: Considerations for Agentforce Loan Product Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_loan_prod_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7340b619779d2b12ba76cb94a790653c8037897d5cf646561877080e790b476b
description: Before creating an agent using the Loan Product Assistance template, consider supported functionality, usage, limitations and allowances, and limits.
products:
  - Financial Services
release: "264"
---
# Considerations for Agentforce Loan Product Assistance

Before creating an agent using the Loan Product Assistance template, consider supported functionality, usage, limitations and allowances, and limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Loan Product Assistance supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | `en_US` |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Agentforce Loan Product Assistance supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Support for Anthropic is coming soon.

| Model |
| --- |
| OpenAI GPT-4o |
|   |

## Einstein Trust Layer Service Support

Agentforce Loan Product Assistance supports the Trust Layer services supported by the [Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US) type.

## Usage Types Billed by Loan Product Assistance

Agentforce for Loan Product Assistance extends the Agentforce Service Agent. Agentforce Service agents use generative AI and Data 360 to ingest, store, and process data. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more detailed information on how usage is billed, see [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

## Metered and Unmetered Consumption

Agentforce for Loan Product Assistance is a template of the Agentforce Service agent. Generative AI usage for this agent and its templates is either metered or unmetered, depending on the permissions assigned to the interacting user. For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US).

## Loan Product Assistance Limitations

- If users see the output getting refreshed while working with Loan Product Assistance Agent, reach out to Salesforce Support to disable streaming.
- The Product Family value must include "loan" for agents to recognize the product as a loan product.