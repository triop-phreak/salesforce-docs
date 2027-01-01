---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fe4ccd2ac042c972717a2c90e6afe126df2e13b1f938b9b0347596ff40badc7
title: Considerations for Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_considerations_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_considerations_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b20b495f99110ee10dfaeb92a891c574779cfb237ea61fcbab831b20cf49e0ed
description: Before creating an agent using the Inventory Management template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Manufacturing
release: "264"
---
# Considerations for Inventory Management

Before creating an agent using the Inventory Management template, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Inventory Management supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Agent Type

The agent template for Inventory Management is based on the Agentforce Employee Agent type.

## Einstein Trust Layer Service Support

Agentforce for Inventory Management supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type.

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## Large Language Model Support

Agentforce for Inventory Management supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

 
| Model |   |
| --- | --- |
| OpenAI GPT-4o |   |