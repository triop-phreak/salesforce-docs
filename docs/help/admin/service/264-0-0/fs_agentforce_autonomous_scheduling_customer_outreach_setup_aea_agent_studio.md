---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4540252bc3ffd3d70f63823037f4623f91eb14807af991157595d63a8576cc6
title: Create an Agentforce Employee Agent for Customer Outreach in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_outreach_setup_aea_agent_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_aea_agent_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60829378534a5035d672e9ad0f7b784316059fe3ebd79b70d1a70a0253fcb9c6
description: Let employees, such as dispatchers and service managers, rebook appointments from the Agentforce panel anywhere in Salesforce.
products:
  - Field Service
release: "264"
---
# Create an Agentforce Employee Agent for Customer Outreach in the New Agentforce Builder

Let employees, such as dispatchers and service managers, rebook appointments from the Agentforce panel anywhere in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51590e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51590e84 ">To build Employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51590e84 ">
              <p>Manage AI Agents and Manage Agentforce Employee Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This task isn’t completed in the Salesforce Go setup and can be done manually.

Before you begin, make sure that [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) is set up and that [Agentforce is enabled](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).

## Create an Agent from an Employee Agent Template

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click **New Agent**.
3. Select an Employee Agent template.
4. Enter the agent’s name and then click **Let’s Go**.
5. Review your agent in Agentforce Builder.
    1. In the Settings section, define the settings that determine how your agent behaves in conversations, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US&type=5) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US&type=5).
    2. In the Subagents section, manage and customize your agent’s [subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_manage.htm&language=en_US&type=5) and [actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&language=en_US&type=5).
    3. In the Data section, select a data library. The Answer Questions with Knowledge action grounds your agent’s responses with it. To create or manage data libraries, see [Setting Up Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&language=en_US&type=5).
6. Add the Appointment Management from Agentforce Panel subagent to the agent.
    1. Open the agent in Agentforce Builder.
    2. From the sidebar, click + to add a subagent and select **Add from Asset Library**.
    3. Find and select the **Appointment Management from Agentforce Panel** subagent.
    4. Click **Add to Agent**.
7. Test your agent and confirm that it performs as expected and meets your security standards on the Preview tab. For more details about testing, see [Preview and Test in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&language=en_US&type=5).
8. You can also connect your agent to [Enhanced Web Chat v1](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_enhanced_chat_v1.htm&language=en_US&type=5#connect_aea_v1), [Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=ai.service_agent_deploy_enhanced_chat_v2.htm&language=en_US&type=5), or [Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack).
9. When you’re ready, [commit and activate](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US&type=5) your agent.
10. Instruct your dispatchers to ask Agentforce to rebook up to 20 appointments.

## Manage Employee Agent Access

Control user access to specific Agentforce Employee agents with permission sets or profiles.

1. Give users access to an Agentforce Employee agent created in the new Agentforce Builder.
    1. In Setup, find and select **Permission Sets** or **Profiles**.
    2. Select a permission set or profile.
    3. Edit the Enabled Agent Access settings.
    4. Select the Agentforce Employee agents that you want to give users access to and then click **Save**.
2. Give users access to the Field Service features.
    1. In Setup, find and select **Permission Sets**.
    2. Open the **Einstein Field Service User** permission set.
    3. Click **Manage Assignments** and then click **Add Assignments**.
    4. Assign the permission set to the relevant admins and dispatchers.