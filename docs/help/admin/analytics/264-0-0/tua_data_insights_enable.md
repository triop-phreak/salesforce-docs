---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ada305f706207ba902044ecd8924ce5090fafce0faf245d58704787cc607b0
title: Turn On Autonomous Insights and Assign an Agent to Tableau Next Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_insights_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_insights_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b52f79cd261a234d4902d1c8128fbae6a5f6991613d75928399d50d9fa4d77b
description: When autonomous insights are enabled, admins or analysts can assign an agent to a user, who then receives proactive insights about their data from the Salesforce app in Slack.
products:
  - Tableau Next
release: "264"
---
# Turn On Autonomous Insights and Assign an Agent to Tableau Next Users

When autonomous insights are enabled, admins or analysts can assign an agent to a user, who then receives proactive insights about their data from the Salesforce app in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44615e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44615e56 ">To enable autonomous insights in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44615e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set and Assign Permission sets</td>

          </tr>
        </tbody>
      </table>

For a user to receive autonomous insights, you need a semantic data model (SDM) that the user has access to. Then, you create an agent and assign it to the user, and the agent also needs access to the SDM. Follow these steps so that a user can receive autonomous insights in Slack:

1. **Salesforce Admin:** [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&language=en_US). Make sure that all users have access to the agent you create.
2. **Salesforce Admin:** [Enable Slack for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&language=en_US).
3. **Salesforce Admin:** [Enable the Tableau Next Model Context Protocol (MCP) Server for Slackbot](https://help.salesforce.com/s/articleView?id=analytics.tua_slack_mcp.htm&language=en_US).
4. **Tableau Next Admin:** Open Tableau Next and click **Administration**. Click **Settings**, click **Tableau Next features**, and then click the toggle to enable Autonomous Insights. Enabling this setting doesn’t automatically send autonomous insights to all users.
5. **Tableau Next Admin:** [Set Up Agent Scoping for Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US) to map the agent to the semantic data model (SDM) that the Autonomous agent explores for insights.
6. **Tableau Next Analyst:** Assign an agent to a Tableau Next user by opening the Tableau Next app. Then, from the left side of Tableau Next, click **Autonomous Insights**. Search for or select a user, click Select an Agent, and select the agent that you want to assign. By default, no agent is selected. If no agent is selected, that user doesn’t receive any autonomous insights.

In Agentforce Studio, analysts can create an Agentforce skill that gives context to the Tableau Agent and guides its discovery. To do this, analysts must have the AI Skill Manager permission set. Make sure that all users (or user groups) who use this skill have view access to the skill and that the Agent also has access to the skill via Agent Availability and have the AI Skill User permission set. To assign an agent to a user, the user also needs the AI Skill User permission set.

After you create and assign the agent to users, autonomous insights are sent every week at 9:00AM Pacific Time by default. If insights are found, they’re ranked by urgency in the message sent by the Salesforce app for Slack. To add instructions so that the agent focuses on data changes that are important to users or to change the time or frequency of when insights are sent, see [Manage Your Autonomous Insight Alerts](https://help.salesforce.com/s/articleView?id=analytics.tua_data_insights_manage.htm&language=en_US).

You can also receive autonomous insights in any other MCP-compatible surface, like Claude or ChatGPT, when you [Enable Tableau Next Model Context Protocol (MCP) Server](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_mcp_enable.htm&language=en_US).