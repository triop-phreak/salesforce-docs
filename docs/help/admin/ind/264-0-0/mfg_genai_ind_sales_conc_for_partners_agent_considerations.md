---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f1f2bee357a2fd7688eb21fb23b3cdcffe7309ab6ffaa639a3535e4ae69c508
title: Considerations for Industries Sales Concierge for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_partners_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_partners_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e85e7e66fc05346e0caa2e40e22cc76bb1a15dfb34a47414e26af81e41c8452f
description: To use the Industries Sales Concierge for Partners agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Manufacturing
release: "264"
---
# Considerations for Industries Sales Concierge for Partners

To use the Industries Sales Concierge for Partners agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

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
              Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing
              add-on to access the action.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Language and Locale Support

Industries Sales Concierge for Partners supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Large Language Model Support

Industries Sales Concierge for Partners supports these models. Agent actions can make calls to other predefined LLMs. Bringing your own model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Industries Sales Concierge for Partners supports the Trust Layer services supported by the [Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5) type.

## Billing Considerations for Agentforce

The subagents and actions for Sales Concierge for Partners are based on the Agentforce Service Agent type.

Agentforce Service agents use generative AI to prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Service agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information, see [Metering for Agentforce and Generative AI Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&language=en_US&type=5).

For more detailed information on how usage is billed, see [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5).

## Industries Sales Concierge for Partners Limitations

- This agent works for only authenticated Experience Cloud users and not guest users. Set up Embedded messaging with Credential-based user verification. See Deploy Sales Concierge for Partners to Experience Cloud Site.
- When displaying results or generating opportunities, the Search Related Product And Parts agent action employs a fixed, default quantity. Configuring quantity selection by the user is not currently supported.