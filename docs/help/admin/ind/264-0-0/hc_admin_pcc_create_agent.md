---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab8d34a5445a0e222ce4a82d948a7e0e88646791ac17030550dd514bda9bf310
title: Create an Agent for Payer Contact Center Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ed7eff8f63d28d997e0003d9e9413c05b1fad766be0c3213f3e859ac3a6e797
description: To help payer contact center reps manage member interactions with real-time access to claims details, member coverage, prior authorization statuses, and provider network searches, create an agent from the Agentforce Employee Agent template. This agent works alongside a human rep, unlike the voice and messaging enabled call deflection agent.
products:
  - Health
release: "264"
---
# Create an Agent for Payer Contact Center Reps

To help payer contact center reps manage member interactions with real-time access to claims details, member coverage, prior authorization statuses, and provider network searches, create an agent from the Agentforce Employee Agent template. This agent works alongside a human rep, unlike the voice and messaging enabled call deflection agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117325e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117325e68 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117325e68 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117325e68 ">To add Agent topic to Agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117325e68 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce Builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&language=en_US) from the asset library to the agent.
    - [Claim Service Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_claim_service_assistance.htm&release=264.0.0&type=5 "Resolve member and provider queries about claims.")
    - [Member Coverage Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_member_coverage_assistance.htm&release=264.0.0&type=5 "Resolve member queries about coverage, benefits, and plan details.")
    - [Prior Authorization Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_prior_authorization_assistance.htm&release=264.0.0&type=5 "Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.")
    - [Provider Network Search](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_provider_netwotk_search.htm&release=264.0.0&type=5 "Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.")
3. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

- **[Subagent: Claim Service Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_claim_service_assistance.htm&release=264.0.0&type=5)**  
    Resolve member and provider queries about claims.
- **[Subagent: Member Coverage Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_member_coverage_assistance.htm&release=264.0.0&type=5)**  
    Resolve member queries about coverage, benefits, and plan details.
- **[Subagent: Prior Authorization Assistance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_prior_authorization_assistance.htm&release=264.0.0&type=5)**  
    Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.
- **[Subagent: Provider Network Search](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_provider_netwotk_search.htm&release=264.0.0&type=5)**  
    Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.