---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff90639cf05260d01121c1c358853f54ab50c1040a7b2d6443b03223a8179f8
title: Considerations for Asset Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dbb2687a010381c8bb679c8b529db7e0c38097fde2e53eecb9950614a156b2b
description: Before creating an agent using the Asset Service Management template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Manufacturing
release: "264"
---
# Considerations for Asset Service Management

Before creating an agent using the Asset Service Management template, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Asset Service Management supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agentforce Asset Service Management supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

 
| Model |   |
| --- | --- |
| OpenAI GPT-4o |   |

## Einstein Trust Layer Service Support

Asset Service Management supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type.

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5).