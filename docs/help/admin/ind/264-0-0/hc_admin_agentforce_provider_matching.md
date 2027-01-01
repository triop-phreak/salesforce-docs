---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 672737933ffddfe3ede6512127691dbaf8b2714a3406875ba8f920a0e0a4fd11
title: Agentforce for Provider Matching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_provider_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_provider_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb45021c73104b4c06058a72f42c8ad124b4a68a045645d8c1f7bc90d028b4e
description: Use the power of generative AI to create an autonomous Provider Matching agent that intelligently engages with and answers common questions from patients and members. Provider Matching helps users find care providers in facilities based on preferences such as provider location, specialty, and gender.
products:
  - Health
release: "264"
---
# Agentforce for Provider Matching

Use the power of generative AI to create an autonomous Provider Matching agent that intelligently engages with and answers common questions from patients and members. Provider Matching helps users find care providers in facilities based on preferences such as provider location, specialty, and gender.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Turn on the generative AI features required for AI agents in your org. Then, based on the Patient and Member Services template, select the Provider Matching subagent to include the Find Providers and Find Provider Info actions in the agent. You must also assign the Provider Matching Access for AI Autonomous Agents (ASA) permission set to the Einstein Agent User created during setup. Finally, integrate the activated agent with your patient portal.

You can also add the Provider Matching subagents and actions to an Agentforce Employee Agent. Any internal user who wants to use it must have the Provider Matching Access for AI Assistive Agents (AEA) permission set.

- **[Turn On Generative AI Features for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_ai_agents_enable_features.htm&release=264.0.0&type=5)**  
    Turn on the generative AI features required for AI agents in your org.
- **[Create an Agent for Provider Matching](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_create.htm&release=264.0.0&type=5)**  
    Help your patients and members use Agentforce for finding care providers by creating an agent based on the Patient and Member Services template. Add the Provider Matching subagent to the agent. Provider Matching helps users find care providers or facilities based on preferences, such as provider location, specialty, and gender.
- **[Assign Permission Sets to the Einstein Agent User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_permissions.htm&release=264.0.0&type=5)**  
    Assign the required permissions to the user record that was created when you set up the Provider Matching agent.
- **[Integrate Patient Services Agent with Digital Channels](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_site.htm&release=264.0.0&type=5)**  
    Complete steps to enable your Provider Matching AI agent to have conversations with authenticated and guest users on your Experience Cloud site.