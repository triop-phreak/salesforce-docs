---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faebbba101ac5855b407d1ee3a93b9557da69e9200f989e0fc6f34c172c4dd58
title: Considerations for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_adjudication_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_adjudication_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8103cc986b4eb78b24840bd414cbbd7a9d73262f67be797024b91de845e0fe39
description: To use the Agentforce Warranty Claims Adjudication agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Manufacturing
release: "264"
---
# Considerations for Warranty Claims Adjudication

To use the Agentforce Warranty Claims Adjudication agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with the Agentforce for Manufacturing add-on or included in Agentforce 1
              Manufacturing Edition.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Language and Locale Support

Agentforce Warranty Claims Adjudication supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Agentforce Warranty Claims Adjudication supports OpenAI GPT-4o. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

## Einstein Trust Layer Service Support

Agentforce Warranty Claims Adjudication supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_employee_agent_considerations.htm&type=5) type.

## Billing Considerations for Agentforce

The subagents and actions for Warranty Claims Adjudication are based on the Agentforce Employee Agent type.

Agentforce Employee agents use generative AI to prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US).

## Warranty Claims Adjudication Limitations

- This agent will work only with authenticated users.
- The agent assists adjudicators but doesn’t approve or reject claims. Adjudicators stay in control of every claim decision.
- Usage of the Send Email to Contacts action is restricted. The agent can draft a request for information but can’t send it.
- When adjudicators work with the agent from Slack using the Warranty Claims Adjudication for Slack template, there’s no automatic context picking. If the Slack channel is for an account, ask the agent to summarize details for that account by name rather than saying “this account.”