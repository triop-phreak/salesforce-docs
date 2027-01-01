---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3f255df957c5dba7109368c4157dd9d4480c05264e5bc2c7bf2cd48e12c60d1
title: Create a Voice or Messaging Enabled Agent for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_create_voice_or_messaging_enabled_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_voice_or_messaging_enabled_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ffb73b5d7b444361e7f6991933d70fb3ea67b1108118354697fac1cdb43156
description: To help members get faster answers on voice calls and messaging channels instead of waiting for a rep, create the Health Contact Center Assistant. The Health Contact Center Assistant deflects simpler queries and transfers complex ones to a rep. This agent uses the Service Agent template.
products:
  - Health
release: "264"
---
# Create a Voice or Messaging Enabled Agent for Payer Contact Center

To help members get faster answers on voice calls and messaging channels instead of waiting for a rep, create the Health Contact Center Assistant. The Health Contact Center Assistant deflects simpler queries and transfers complex ones to a rep. This agent uses the Service Agent template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227590e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227590e68 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227590e68 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227590e68 ">To add Agent topic to Agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227590e68 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Use the Health Contact Center Assistant to resolve basic claim, prior authorization, and eligibility queries, answer questions about existing cases, and handle post-call tasks such as case creation, transcript summaries, and engagement records.

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) based on the Service Agent template.
2. In Agentforce Builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&language=en_US) from the asset library to the agent.
    - [Contact Center Identity Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_contact_center_identity_verification.htm&release=264.0.0&type=5 "Verify patient identity before disclosing Protected Health Information (PHI).")
    - [Claim Service Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_claim_service_assistance.htm&release=264.0.0&type=5 "Resolve member and provider queries about claims.")
    - [Prior Authorization Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_prior_authorization_assistance.htm&release=264.0.0&type=5 "Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.")
    - [Provider Network Search](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_provider_netwotk_search.htm&release=264.0.0&type=5 "Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.")
    - General FAQ
3. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

- **[Subagent: Contact Center Identity Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_contact_center_identity_verification.htm&release=264.0.0&type=5)**  
    Verify patient identity before disclosing Protected Health Information (PHI).