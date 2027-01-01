---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c52bdf9aa4494b09bf24c8baac4647b5d6a72164045c29626bee34806c30c0
title: Set Up Agentforce for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_agentforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b528daaea493bde5eb59430ddaf24dfdc3e7b1514c60511fc3816dc4d3d04ec
description: To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Payer Contact Center

To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103770e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103770e71 ">To set up Agentforce for Payer Contact Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103770e71 ">Contact Center Agent for Health Cloud</td>

          </tr>
        </tbody>
      </table>

To set up Agentforce for Payer Contact Center, complete these prerequisites.

- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
- [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
- From Setup, go to Health Cloud, and turn on Einstein for Health Cloud.
- [Enable Contact Center for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enable_admin_settings.htm&language=en_US).
- [Create an Agent for Payer Contact Center Reps](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_agent.htm&release=264.0.0&type=5 "To help payer contact center reps manage member interactions with real-time access to claims details, member coverage, prior authorization statuses, and provider network searches, create an agent from the Agentforce Employee Agent template. This agent works alongside a human rep, unlike the voice and messaging enabled call deflection agent.").
- [Create a Voice or Messaging Enabled Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_voice_or_messaging_enabled_agent.htm&release=264.0.0&type=5 "To help members get faster answers on voice calls and messaging channels instead of waiting for a rep, create the Health Contact Center Assistant. The Health Contact Center Assistant deflects simpler queries and transfers complex ones to a rep. This agent uses the Service Agent template.")

1. In Setup, find and select **Contact Center for Health Cloud**.
2. Select **Agentforce for Payer Contact Center**.
3. Complete the listed steps.
    
    The guided setup links back to this page for additional details to help you complete certain steps.

- **[Create an Agent for Payer Contact Center Reps](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_agent.htm&release=264.0.0&type=5)**  
    To help payer contact center reps manage member interactions with real-time access to claims details, member coverage, prior authorization statuses, and provider network searches, create an agent from the Agentforce Employee Agent template. This agent works alongside a human rep, unlike the voice and messaging enabled call deflection agent.
- **[Create a Voice or Messaging Enabled Agent for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_voice_or_messaging_enabled_agent.htm&release=264.0.0&type=5)**  
    To help members get faster answers on voice calls and messaging channels instead of waiting for a rep, create the Health Contact Center Assistant. The Health Contact Center Assistant deflects simpler queries and transfers complex ones to a rep. This agent uses the Service Agent template.
- **[Create a Permission Set for Payer Contact Center Agent Access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_access_create_permission_set.htm&release=264.0.0&type=5)**  
    Create a permission set and add access for using the agent that you created for Payer Contact Center. Assign this permission set to the contact center reps to help them use the agent effectively.
- **[Configure Agentforce for Claims](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_claims.htm&release=264.0.0&type=5)**  
    Configure the data streams, flows, and subagent settings that help Agentforce answer claims questions in Payer Contact Center.
- **[Configure Agentforce for Member Benefits and Eligibility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_member_benefits.htm&release=264.0.0&type=5)**  
    To answer member benefits and eligibility questions in Payer Contact Center, configure the data streams, flows, prompts, and subagent settings that support the Member Coverage Assistance subagent.
- **[Configure Agentforce for Prior Authorization](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_prior_auth.htm&release=264.0.0&type=5)**  
    To handle prior authorization questions in Payer Contact Center, configure the data streams, flows, and subagent settings that support the Prior Authorization Assistance subagent.
- **[Configure Agentforce for Provider Network Search](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_configure_agentforce_provider_network.htm&release=264.0.0&type=5)**  
    To handle provider network searches in Payer Contact Center, configure the flows and subagent settings that support the Provider Network Search subagent.
- **[Set Up Agentforce Voice for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_setup.htm&release=264.0.0&type=5)**  
    To route incoming calls and web chat messages from members to the Health Contact Center Assistant, set up Agentforce Voice for Payer Contact Center. The Health Contact Center Assistant verifies the caller, answers questions about claims, prior authorizations, member plan coverage, and provider networks, and creates cases for follow-up. This setup builds the Health Contact Center Assistant agent from a template and connects it to a Salesforce Voice phone number and, optionally, an enhanced web chat channel.