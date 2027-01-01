---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e38168e38a0baf253d795eba0c886b5d53a565c8ca1d481e37c48203c59928
title: Considerations for Automotive Sales Concierge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_ind_sales_assistance_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_ind_sales_assistance_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ea143f7ff9a782658eda7f334b8b4c4e067d2ba7fa8696a637093d05da30ef0
description: To use the Agentforce Automotive Sales Concierge agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Automotive
release: "264"
---
# Considerations for Automotive Sales Concierge

To use the Agentforce Automotive Sales Concierge agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Automotive Sales Concierge supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agentforce Automotive Sales Concierge supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Agentforce Automotive Sales Concierge supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US) type.

## Billing Considerations for Agentforce

The subagents and actions for Automotive Sales Concierge are based on the Agentforce Employee Agent type.

Agentforce Employee agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Service agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US).

## Automotive Sales Concierge Limitations

- To ensure proper functionality, use the out-of-the-box (OOTB) template subagents provided with this agent. These subagents contain essential predefined custom variables required for the agent to operate correctly. See [Automotive Sales Concierge Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_concierge_agent_topic_ref.htm&release=264.0.0&type=5 "A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.").