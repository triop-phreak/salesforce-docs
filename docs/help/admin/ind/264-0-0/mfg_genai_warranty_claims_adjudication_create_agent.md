---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fadfc37fdb79e5a0b8261b194dba04ef5f8dafaa7a609d68cdc0d28d214c5784
title: Create an Agent from the Warranty Claims Adjudication Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_adjudication_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_adjudication_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a492f473dff35640bb39afd9ef504466dbc4789a96ac9dda7095dede6f7211bb
description: Give adjudicators an Agentforce Employee agent that summarizes queue volume, ranks claims by value and age, and flags fraud risks.
products:
  - Manufacturing
release: "264"
---
# Create an Agent from the Warranty Claims Adjudication Template

Give adjudicators an Agentforce Employee agent that summarizes queue volume, ranks claims by value and age, and flags fraud risks.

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

1. [Set up Einstein generative AI to get access to powerful generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) by using the Warranty Claims Adjudication template, and configure the settings for your company.

You can also set up and manage Manufacturing Cloud agents in Slack. Adjudicators can work with the agent from Slack by using the Warranty Claims Adjudication for Slack template. There’s no automatic context picking in Slack. If the Slack channel is for an account, ask the agent to summarize details for that account by name rather than saying “this account.”

To adjudicate claims, adjudicators launch the Agentforce panel and enter an utterance, such as “Show claim history for Acme Industries.”