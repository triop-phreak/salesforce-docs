---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e779d3959eb836980f9caba47dec5157b023f94d29dec2b09187c2b9238726a
title: Considerations for Automotive Warranty Claims Assistance for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_mgmt_for_partners_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81f06e1c01eefc924d92badc3c8cf6942f6c0a227b3e0e72ab22c00bac12948b
description: To use the Agentforce Automotive Warranty Claims Assistance for Partners agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Automotive
release: "264"
---
# Considerations for Automotive Warranty Claims Assistance for Partners

To use the Agentforce Automotive Warranty Claims Assistance for Partners agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce Automotive Warranty Claims Assistance for Partners supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agentforce Automotive Warranty Claims Assistance for Partners supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Agentforce Automotive Warranty Claims Assistance for Partners supports the Trust Layer services supported by the [Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5) type.

## Billing Considerations for Agentforce

The subagents and actions for Automotive Warranty Claims Assistance for Partners are based on the Agentforce Service Agent type.

Agentforce Service agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Service agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5).

## Automotive Warranty Claims Assistance for Partners Limitations

- This agent works for only authenticated Experience Cloud users and not guest users. Set up Embedded messaging with Credential-based user verification. See [Deploy Automotive Warranty Claims Assistance for Partners to Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup.htm&release=264.0.0&type=5 "Make your Automotive Warranty Claims Assistance for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.").
- The agent is recommended for usage by Partner users. To open usage for Customer Community Plus users, it is recommended to remove the ​​Send Email to Contacts and the ​Get Warranty Related Record Summary​​​ agent actions from the agent.