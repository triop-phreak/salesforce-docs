---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5db635caf75e9ea40c29a1db0d9448f4493a3b3490e1a66315089a2853865ab3
title: Considerations for Automotive Warranty Claims Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_mgmt_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2acfb701d825a9e7eb37324596c1219a99236fb7e52a70897cd463139b32ed6
description: To use the Agentforce Automotive Warranty Claims Assistance agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Automotive
release: "264"
---
# Considerations for Automotive Warranty Claims Assistance

To use the Agentforce Automotive Warranty Claims Assistance agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Automotive Warranty Claims Assistance supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agentforce Automotive Warranty Claims Assistance supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Agentforce Automotive Warranty Claims Assistance supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_employee_agent_considerations.htm&type=5) type.

## Billing Considerations for Agentforce

The subagents and actions for Automotive Warranty Claims Assistance are based on the Agentforce Employee Agent type.

Agentforce Employee agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US).

## Automotive Warranty Claims Assistance Limitations

- This agent will work only with authenticated users.
- To ensure optimal performance, employ the first version of embedded service deployments. The second version typically fails to execute actions related to summarization effectively.
- When searching for warranty claims for an account, only the top 5 claims for an account are shown at a time, sorted based on the Created Date field. Users can customize this in the ​Get Warranty Claims for Account agent action.
- Similarly, when searching for the vehicles for a customer account, the top 5 vehicles are shown at a time, sorted on the Created Date field. Users can customize this in the Get Account Vehicles with Extended Parameters agent action.
- Make sure to set up Warranty Lifecycle Management in your org and make sure part coverages are present for products in the form of Warranty Term Coverage records.
- Usage of the ​​Send Email to Contacts action is restricted to partner scenarios or internal employee requirements within the agent framework.
- For Customer Community Plus users, it is recommended that implementation partners develop unique email actions by customizing the standard functionality provided out-of-the-box.