---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ce68fd7d466f1382dbd6bb0537c3fc00a22ac905939dcb25367a65a867c03c8
title: Create an Agentforce Service Agent for Customer Outreach in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_outreach_setup_asa_agent_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_asa_agent_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ccc0a83f131df69405ab435d6e8138bd7c9d83a266cc9d17ea6894119b0a2ac
description: Create an additional agent that rebooks service appointments, coordinates asset maintenance appointments, and sends customers reminders about their upcoming appointments.
products:
  - Field Service
release: "264"
---
# Create an Agentforce Service Agent for Customer Outreach in the New Agentforce Builder

Create an additional agent that rebooks service appointments, coordinates asset maintenance appointments, and sends customers reminders about their upcoming appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52418e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52418e84 ">To build and manage Service Agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52418e84 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important Customer Outreach requires a separate agent from the Customer-Initiated Scheduling agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you’ve used Salesforce Go to set up your agent, all of these steps are already completed and you can skip to [Routing Your Agent](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_routing_studio.htm&release=264.0.0&type=5 "Set up flows to route conversations to the required agent and from the agent to an escalation queue, rep, or other destination you specify."). If you’re building this agent manually, follow these steps.

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click **New Agent**.
3. Select the **Field Service Customer Outreach Scheduling** template.
4. Under Agent Details, select or create an **Agent’s User Record** for this agent. To securely access data and perform actions, Service agents operate as an agent user, or a Salesforce integration user with all the permissions that the agent needs to do its job.
5. Enter the agent’s name and then click **Let’s Go**.
6. Review your agent in Agentforce Builder.
    1. In the Settings section, define the settings that determine how your agent behaves in conversations, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US&type=5) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US&type=5).
    2. In the Subagents section, manage and customize your agent’s subagents and actions.
    3. In the Data section, select a data library. The Answer Questions with Knowledge action grounds your agent’s responses with it. To create or manage data libraries, see [Setting Up Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&language=en_US&type=5).
7. Click **Preview** to test your agent and confirm that it performs as expected and meets your security standards. You can simulate your agent’s behavior with mock data without risking any changes to your actual data or org. Use trace to dig into the steps the agent performed, and ask Agentforce to help you understand your agent’s behavior at any step. See [Preview and Test in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&language=en_US&type=5) for more details.
8. Connect your agent to service channels to transfer agent conversations. See [Connect an Agent to Messaging](https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy_messaging.htm&language=en_US&type=5) for more information on deploying your agent to a Messaging channel.
9. When you’re ready to use your agent outside of the builder, click **Commit Version**. You must commit an agent version before you can activate it. Committed versions can’t be edited. To continue making changes after committing, create a new version by clicking **New Version**. See [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&language=en_US&type=5) for more information.
10. When you’re ready, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US&type=5).
11. Set up omni-channel flows to [route conversations](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_routing_studio.htm&release=264.0.0&type=5 "Set up flows to route conversations to the required agent and from the agent to an escalation queue, rep, or other destination you specify.") to the relevant agent and from the agent to an escalation queue, rep, or other destination you specify.
12. Optionally, [configure](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_configure_studio.htm&release=264.0.0&type=5 "You can modify the behavior of Autonomous Scheduling by configuring the agent and its various components. Your agent includes details and is composed of subagents that include actions, and some of them call flows. You can configure any of these components. For example, in the agent details you can configure the welcome message, in the subagent you can configure the instructions, and in the flows you can change the scheduling policy, operating hours and more.") your agent to suit your needs.
13. [Monitor](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_monitor_understand_studio.htm&release=264.0.0&type=5 "Learn about how engagement topics connect between messaging sessions and service appointments.") your agent.