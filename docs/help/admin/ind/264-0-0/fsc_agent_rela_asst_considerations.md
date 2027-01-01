---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6257005e6ef0f84666ffaad79bd6f6debdcea3ebe1c0d28ad5b209a918148442
title: Considerations for Agentforce Banking Relationship Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_rela_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d427fcd05315f510e75010b9c75f583d3a7e3ceb3e9c6f6ce01f47909e9ac83
description: Before creating an agent using the Banking Relationship Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Financial Services
release: "264"
---
# Considerations for Agentforce Banking Relationship Assistance

Before creating an agent using the Banking Relationship Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Banking Relationship Assistance supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | `en_US` |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Agentforce Banking Relationship Assistance supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |
|   |

## Einstein Trust Layer Service Support

Agentforce Banking Relationship Assistance supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US) type.

## Banking Relationship Assistance Limitations

- In salesforce orgs where streaming API is enabled, restructured meeting notes might disappear from the screen after they are created. If this happens, simply ask the agent to show the notes again, which usually resolves the issue. If the problem continues, contact Salesforce support for help.

## Other Limitations

- The agent can't process a request accurately if the request contains combined utterances from multiple subagents. For example, the request "Show the balance and recent transactions" is not processed as intended.
- The Query Records agent action can't run complex aggregation queries, such as "Get all financial accounts for Julia Green."
- The agent input confirmation screen shows the input values entered by a user without their corresponding labels.
- The agent actions currently support only the Dollar currency.
- The Identify Record By Name agent action provides the most accurate results when used from a specific account record page, as this gives the agent the necessary context to find the correct record.