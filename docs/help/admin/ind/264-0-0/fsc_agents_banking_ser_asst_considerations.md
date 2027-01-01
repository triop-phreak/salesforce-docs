---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4638014efa71a7672a0bf73195990a4c9caecbe9f72ee35b98abca283d0958dc
title: Considerations for Banking Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 420bf13ba415527421c261570382aa31c85eed2365066506b56b1b8f0cc64877
description: Keep these considerations in mind when using the Banking Service Assistant template to create your agent.
products:
  - Financial Services
release: "264"
---
# Considerations for Banking Service Assistant

Keep these considerations in mind when using the Banking Service Assistant template to create your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Language and Locale Support

Banking Service Assistant supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | en\_US |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Banking Service Assistant supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Banking Service Assistant supports the Trust Layer services supported by the [Agentforce Service Assistance](https://help.salesforce.com/s/articleView?id=service.sp_billing.htm&language=en_US) type.

## Usage Types Consumed by Banking Service Assistant

The subagents and actions for Banking Service Assistant are based on the Agentforce Service Assistant type.

Agentforce Service Assistant uses generative AI to prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Service Assistant impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

Agentforce Service Assistant usage is metered based on the permissions assigned to the interacting user. For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US).

For more detailed information on how usage is billed, see [Considerations for Agentforce Service Assistant.](https://help.salesforce.com/s/articleView?id=service.sp_billing.htm&language=en_US)

For more information on how usage is billed, refer to your contract or contact your account executive.

## Banking Service Assistant Limitations

- Banking Service Assistant creates one service plan per messaging session. To handle another service request that requires a different service plan, end the current session and start a new messaging session.
- The Service Assistant component requires a page reload to display the output of an agent action when there is no response.
- The Service Assistant component doesn’t support localization.
- Banking Service Assistant doesn’t support agents created in the New Agentforce Builder.
- Service Assistant supports only agents cloned from the designated Agentforce Service Agent template. Other template types aren’t supported.
- When new actions are released, manually add them to the applicable subagents and configure their input and output variable mappings.
- To use an agent created from the Banking Service Assistant template, create an autolaunched flow that returns the agent API name and add the flow to the Service Assistant setup configuration.

## Other Limitations

- The agent can't process a request accurately if the request contains combined utterances from multiple subagents. For example, the request "Show the balance and recent transactions" is not processed as intended.
- To use currency related subagents, such as Financial Account Balances and Financial Account Transactions, [enable multiple currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&language=en_US).