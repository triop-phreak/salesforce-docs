---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 384b0960a99c2dabf219ecee3ff367184ea8a3027558aa4f637ced46cc57a73e
title: Considerations for Agentforce Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e5dd82e0b798f70caf3744637f4072e1a8b565096c2b481f3f578ed14081102
description: Keep these considerations in mind when using the Banking Service Customer Assistance template to create your agent.
products:
  - Financial Services
release: "264"
---
# Considerations for Agentforce Banking Service Customer Assistance

Keep these considerations in mind when using the Banking Service Customer Assistance template to create your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Language and Locale Support

Agentforce Banking Service Customer Assistance supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | `en_US` |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Agentforce Banking Service Customer Assistance supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |
|   |

## Einstein Trust Layer Service Support

Agentforce Banking Service Customer Assistance supports the Trust Layer services supported by the [Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US) type.

## Usage Types Consumed by Banking Service Customer Assistance

The subagents and actions for Banking Service Customer Assistance are based on the Agentforce Service Agent type.

Agentforce Service agents use generative AI to prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Service agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

Agentforce Service agent usage is metered based on the permissions assigned to the interacting user. For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US)

For more detailed information on how usage is billed, see [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US).

For more information on how usage is billed, refer to your contract or contact your account executive.

## Banking Service Customer Assistance Limitations

- The subagents and actions included in the Banking Service Customer Assistance template are available only to verified users.

## Other Limitations

- For agents created in the Legacy Builder, the confirmation message after a successful case creation doesn't include a link to the case. However, users can include the link by editing the subagent instructions.
- The agent can't process a request accurately if the request contains combined utterances from multiple subagents. For example, the request "Show the balance and recent transactions" is not processed as intended.
- To use currency related subagents, such as Financial Account Balances and Financial Account Transactions, [enable multiple currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&language=en_US).