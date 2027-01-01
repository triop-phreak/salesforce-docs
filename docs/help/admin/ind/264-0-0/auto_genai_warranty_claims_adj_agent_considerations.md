---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f5e5f877e79d5fb067240a4051eddea73b1aef934268dc856d721bfb66de02
title: Considerations for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_adj_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910108af5af0c854d800c1cf644360605c47c4e377f68a77354cd0e30e2b28ba
description: To use the Warranty Claims Adjudication agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Automotive
release: "264"
---
# Considerations for Warranty Claims Adjudication

To use the Warranty Claims Adjudication agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Warranty Claims Adjudication supports English (United States) in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

## Einstein Trust Layer Service Support

Warranty Claims Adjudication supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_employee_agent_considerations.htm&type=5) type.

## Billing Considerations for Agentforce

The subagents and actions for Warranty Claims Adjudication are based on the Agentforce Employee Agent type.

Agentforce Employee agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_employee_agent_considerations.htm&type=5).

## Warranty Claims Adjudication Limitations

- This agent works with authenticated employee users, such as claim adjudicators and warranty underwriters.
- Set up Warranty Lifecycle Management in your org. Create warranty term and asset warranty records so the agent can check warranty expiry.
- The agent assists adjudicators but doesn’t approve or reject claims. Adjudicators stay in control of every claim decision.
- The agent can draft a request for information but can’t send it.
- When adjudicators work with the agent from Slack using the Warranty Claims Adjudication for Slack template, there's no automatic context picking. If the Slack channel is for an account, ask the agent to summarize details for that account by name rather than saying "this account."