---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72b0f3b1ada296d9d0718f45c1c6a0b3dbd41bddb2653c8149d3d988a55073dc
title: Create an Agent for Home Healthcare Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7600ca29886ec15096299fd7f99c99ca1849aee752964e2a3501087b048649dd
description: Help your care coordinators use Agentforce for home healthcare by creating an agent based on the Agentforce Employee Agent template. Add the Home Health specific subagents from the asset library to the agent. Apply contextual filters to make sure that the agent uses the right subagent on the Account and Voice Call record pages.
products:
  - Health
release: "264"
---
# Create an Agent for Home Healthcare Management

Help your care coordinators use Agentforce for home healthcare by creating an agent based on the Agentforce Employee Agent template. Add the Home Health specific subagents from the asset library to the agent. Apply contextual filters to make sure that the agent uses the right subagent on the Account and Voice Call record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126895e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126895e66 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126895e66 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126895e66 ">To add subagent to agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126895e66 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce Builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    - [Patient Home Healthcare Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare.htm&type=5&language=en_US)
    - [Patient Home Healthcare Management on Voice Call](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_voicecall.htm&type=5&language=en_US)
3. For the Account record page, [create a filter](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&type=5&language=en_US) with these conditions, apply the AND rule, and associate the filter with the Patient Home Healthcare Management subagent.
    - currentPageType Equals standard\_recordPage.
    - currentObjectApiName Equals Account
4. For the Voice Call record page, [create a filter](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&type=5&language=en_US) with these conditions, apply the AND rule, and associate the filter with the Patient Home Healthcare Management on Voice Call subagent.
    - currentPageType Equals standard\_recordPage.
    - currentObjectApiName Equals VoiceCall
5. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
6. Save your changes.

Now that you’ve set up an agent, create a data library with information on home healthcare services and assign the library to your agent.

- **[Subagent: Patient Home Healthcare Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare.htm&release=264.0.0&type=5)**  
    The Patient Home Healthcare Management subagent summarizes patient medical information and healthcare history for home healthcare on the Patient Account record page. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and offers information and recommendations on home healthcare services using Salesforce knowledge articles.
- **[Subagent: Patient Home Healthcare Management on Voice Call](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_voicecall.htm&release=264.0.0&type=5)**  
    The Patient Home Healthcare Management on Voice Call subagent identifies the patient account from a voice call record and drafts a comprehensive summary of the patient’s medical information and healthcare history for home healthcare. The subagent extracts home visit requirements, including quotes and benefit information, from voice call transcripts and provides recommendations based on Salesforce knowledge articles.