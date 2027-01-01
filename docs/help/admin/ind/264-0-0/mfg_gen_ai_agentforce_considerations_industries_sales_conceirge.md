---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa2f5857b8e99f4e6a4fee03f70d3dfea90bbcd7c66c24043f434bedeaacf44a
title: Considerations for Industries Sales Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_considerations_industries_sales_conceirge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_considerations_industries_sales_conceirge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddb53b0ce841fa20f8aa96c6375ba15113504239d3db058ebc753fc1191ba598
description: Before creating an agent using the Industries Sales Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Manufacturing
release: "264"
---
# Considerations for Industries Sales Assistance

Before creating an agent using the Industries Sales Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Industries Sales Assistance supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Agent Type

The agent template for Industries Sales Assistance is based on the Agentforce Employee Agent type.

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## Large Language Model Support

Agentforce Industries Sales Assistance supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

 
| Model |   |
| --- | --- |
| OpenAI GPT-4o |   |

## Einstein Trust Layer Service Support

Industries Sales Assistance supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type.

## Industries Sales Assistance Limitations

To ensure proper functionality, use the out-of-the-box (OOTB) template subagents provided with this agent. These subagents contain essential predefined custom variables required for the agent to operate correctly. See [Industries Sales Assistance](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_topic_reference_industries_sales_assistance.htm&type=5&language=en_US).