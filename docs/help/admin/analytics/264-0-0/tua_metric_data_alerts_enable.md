---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae1cee149acbcfb2faa1e13365da298729aa3cdd11ad1fb2d4a857a5c1ee6ef
title: Create a Tableau Agent for Proactive Data Alerts in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_data_alerts_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e783122fdc2777b78c9776573e262bdd4e77fb7f85523c5c7c943da7ec4063b8
description: The Analytics and Visualization V2 template and its Data Analysis and Data Alert Management subagents enable proactive data alerts in Tableau Agent. Use this template to create a Tableau Agent that analyzes data from Tableau Next metrics and semantic data models to send you customized data alerts.
products:
  - Tableau Next
release: "264"
---
# Create a Tableau Agent for Proactive Data Alerts in Tableau Next

The Analytics and Visualization V2 template and its Data Analysis and Data Alert Management subagents enable proactive data alerts in Tableau Agent. Use this template to create a Tableau Agent that analyzes data from Tableau Next metrics and semantic data models to send you customized data alerts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61906e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61906e56 ">To enable data alerts in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61906e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set and Assign Permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61906e56 ">To build and manage employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61906e56 ">Manage AI Agents, or, Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

Guided setup is available for a single, automated workflow to set up Tableau Next, turn on AI features, and create Tableau Agents. For more information, see [Guided Tableau Next Setup](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&language=en_US).

This topic is related to the section "Create an Agent with the Analytics and Visualization Template" in [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5&language=en_US) and [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note After July '26, to create a Tableau Agent with proactive data alerts, you must use the new Analytics and Visualization V2 template. Admins must start in the Agentforce Studio app to create a new agent.

The Analytics and Visualization V2 template requires the **Data Q&A Indexing and Semantic Enrichments** setting to be enabled in Data 360, and the **Tableau Agent** , **Data Analysis**, and **Tableau Agent: Data Alert Management** settings to be enabled in Tableau Next.

Before following the steps in this topic, confirm these settings are enabled as described in the section "Confirm the Data Q&A Indexing and Semantic Enrichments Setting is Enabled in Data 360" and "Activate Tableau Agent in Tableau Next" in [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5&language=en_US) .

1. From the App Launcher, enter `Agent`, and then select the Agentforce Studio app.
2. On the Agents tab, click **New Agent**.
3. In Agentforce Builder, find the **Analytics and Visualization V2** agent template, and then click **Select**. Enter the agent's name and then click **Let's Go**.
4. In the Settings section, define the settings that determine how your agent behaves in conversations, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US&type=5) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US&type=5).
5. In the Subagents section, confirm that **Data Analysis** and **Data Alert Management** are listed as a subagents.
6. To give your users access to the new agent, add the new agent to the agent access list for a permission set, and add users to that permission set. For information, see [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US).
    1. From Setup, in the Quick Find box, enter `Permission`, and then select **Permission Sets**. Open an existing permission set. Or, click **New** to create and save it.
    2. In the Apps section, click **Agent Access** tab, and then click **Edit**.
    3. Select your agent in the list, click **Add** (right arrow), and then click **Save**.
    4. In the **Permission Sets** page, click **Manage Assignments**. Add users to this permission set.
7. When you're ready, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US).
    1. In the Agentforce Builder page, click **Activate** to make the agent live. Note that you might see a "Configuration Issues Detected" message. Continue with activation.
8. Verify the new agent in Tableau Next.
    1. Open a metric or dashboard in Tableau Next.
    2. Click the Agentforce button ![Agentforce icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/agentforce_icon.png) to open the Agentforce panel.
    3. In the Select Agent list, select the new agent.
    4. Ask a question about the data and verify a response is generated.
        
        You can test your agent and confirm that it performs as expected and meets your security standards on the Preview tab. For more details about testing, see [Preview and Test in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&language=en_US&type=5).