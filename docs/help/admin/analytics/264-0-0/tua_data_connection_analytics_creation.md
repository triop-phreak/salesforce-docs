---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc2dcf941eaff8041c12f83b1afe2ebd93d00abede0f79edb2cb4fc44d30748
title: "Analyzing Data with Tableau Agent: Analytics Authoring (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_connection_analytics_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93798ccdf0e3a1706c7884dce7d2cd981586636db7c64ab17b6620fe730b6934
description: When you analyze data with a Tableau Agent, the agent guides you from questions about your data to insights with greater efficiency. Ask business questions in natural language, and the agent discovers the relevant data, determines what assets are required to answer your questions, and creates them as needed.
products:
  - Tableau Next
release: "264"
---
# Analyzing Data with Tableau Agent: Analytics Authoring (Beta)

When you analyze data with a Tableau Agent, the agent guides you from questions about your data to insights with greater efficiency. Ask business questions in natural language, and the agent discovers the relevant data, determines what assets are required to answer your questions, and creates them as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Depending on your question, the agent first searches existing semantic models and visualizations, discovers the relevant data, and generates the visualizations and other assets needed for analysis. The agent also saves generated visualizations and other assets in Tableau Next for future use. You can add generated visualizations to dashboards, continue refining them through conversation, or open them in Tableau Next Visualization Builder to edit and save your changes. You can also use the Agentforce side panel to ask questions about and work with assets on the current page.

## How Tableau Agent Helps You Analyze Data with the Analytics Authoring Template

Tableau Agent lets you use natural language to discover data and build visualizations using existing or new assets needed for analysis.

- **Discover and understand your data**. Ask what data is available for analysis. The agent reviews the data you have access to, then identifies and summarizes available Data Lake Objects, Data Model Objects, tables, and relationships to help you get started. For example: What data is available to analyze sales performance?
- **Analyze your data**. Ask questions about your data in natural language, and the agent analyzes the available data to answer your questions. For example: What were the top 10 products by revenue last quarter?
- **Create and work with visualizations**. The agent generates visualizations to answer your questions. Create visualizations with multiple dimensions and measures to compare several categories and metrics in one view. Add filters to focus on relevant data, and manage fields, sorting, mark type, color encoding, labels, and tooltips. Continue refining the results through conversation or in Tableau Next Visualization Builder. For example: Compare sales performance across regions in a bar chart.
- **Build the assets required for analysis**. Depending on your question, the agent determines whether additional assets are needed and creates them for you. It can create semantic models, add the required data objects and relationships, and include calculated fields needed to answer your questions.
- **Manage Tableau Next assets**. Create workspaces and add assets to them. Search existing assets, such as semantic models, visualizations, and dashboards. You can also work with Data Lake Objects, Data Model Objects, data spaces, tables, and SQL queries.
- **Guide your analysis**. Continue the conversation with follow-up questions or the next steps the agent suggests. If the agent can't complete a request automatically, it explains what is needed and guides you through the remaining steps. For example: break down the top 10 products by revenue by product category.

- **[Enable Data Connection and Analytics Creation with Tableau Agent (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Enable Tableau Agent to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.
- **[Grant Access to Tableau Agent (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Grant users access to your Tableau Agent by configuring and assigning the permission set created for the agent. The permission set has the same name as your agent.
- **[Analyze Data Through Conversations with Tableau Agent (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Use Tableau Agent in Tableau Next to explore and analyze your data. Ask business questions in natural language, refine your analysis through follow-up prompts, and generate visualizations and semantic models without leaving the conversation.
- **[Tableau Agent—Analytics Authoring Template: Limitations (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Review these limitations before using the Analytics Authoring template in Tableau Agent:

## Enable Data Connection and Analytics Creation with Tableau Agent (Beta)

Enable Tableau Agent to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24553e184">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e184 ">To update Tableau Next settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e184 ">Tableau Next Admin permission set</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e184 ">To build and manage Analytics Authoring agents:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e184 ">Manage AI Agents, or, Customize Application</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next Agent contains pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/beta-agreements/Beta-Services-Agreement.pdf) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of these pilot or beta services is at the Customer's sole discretion.

Administrative Prerequisites

- [Enable Agentforce for your org](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
- [Enable Einstein Bots for your org](https://help.salesforce.com/s/articleView?id=service.bots_service_enable.htm&type=5&language=en_US).

Create a Tableau Agent

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. On the **General** page, enable **Data Connection and Analytics Creation (Beta)**.
3. Create an agent by using the **Analytics Authoring (Beta)** template and configure its settings.
    1. From **Setup**, in the **Quick Find** box, enter Agentforce Studio.
    2. Click **\+ New Agent**.
    3. Click **Create Agent**.
    4. In the Agentforce Builder, select the **Analytics Authoring (Beta)** template.
    5. Enter a name for your agent.
    6. Click the **Developer Name** field to populate it automatically from the agent name.
    7. After reviewing the agent configuration, save your changes.
    8. Review the agent definition, make changes if needed, and click **Save**.
    9. Click **Commit This Version** and confirm the version commit.
    10. Click **Activate**.

## Grant Access to Tableau Agent (Beta)

Grant users access to your Tableau Agent by configuring and assigning the permission set created for the agent. The permission set has the same name as your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Configure Agent Permissions (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Configure the permission set created for your Tableau Agent to grant it access.
- **[Assign Permission Set to Users (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Enable an agent with the Analytics Authoring agent template to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.
- **[Configure System Permissions (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    Enable an agent with the Analytics Authoring agent template to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.

### Configure Agent Permissions (Beta)

Configure the permission set created for your Tableau Agent to grant it access.

1. From **Setup**, in the **Quick Find** box, enter Permission Sets, and then select **Permission Sets**.
2. Select the permission set with the same name as your agent.
3. Under **Apps**, click **Agent Access**.
4. Click **Edit**.
5. Enable the agent and save your changes.

### Assign Permission Set to Users (Beta)

Enable an agent with the Analytics Authoring agent template to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.

1. Click **Manage Assignments**.
2. Click **Add Assignments**.
3. Select the checkbox next to each user that you want to assign the agent to, and click **Assign**.

### Configure System Permissions (Beta)

Enable an agent with the Analytics Authoring agent template to let Tableau Next users explore data, generate semantic models needed for analysis, and create visualizations using natural language.

1. On the Permission Set page, under **System**, select **System Permissions**.
2. Click **Edit**.
3. Enable these permissions:
    1. Explore Data in Tableau.
    2. Use Tableau Conversations.
4. Click **Save**.

## Analyze Data Through Conversations with Tableau Agent (Beta)

Use Tableau Agent in Tableau Next to explore and analyze your data. Ask business questions in natural language, refine your analysis through follow-up prompts, and generate visualizations and semantic models without leaving the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24553e701">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e701 ">To explore data in Tableau:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24553e701 ">Tableau Unmetered Consumer or Tableau Next Consumer or Tableau Unmetered Self-Service
                  Consumer or Tableau Next Self-Service Consumer permission set</td>

              </tr>
            </tbody>
          </table>

To analyze and visualize data with Tableau Agent:

1. On the Tableau Next home page, select **Conversations**. Alternatively, open a workspace or visualization and click the Agentforce icon to open the side panel. Select the Tableau Agent you created using the Analytics Authoring (Beta) template.
2. In the conversation window or Agentforce panel, enter your business question or analytic goal in natural language. For example: "Show total sales by region for this quarter."
    
    If you aren't sure where to begin, ask what data is available or what data can answer your question.
    
    You can review the reasoning workflow while Tableau Agent prepares its response and after it returns the response.
3. Review the response in one of two ways:
    1. Scroll through the conversation window to review the response inline.
    2. Click the **Pencil** icon to edit a visualization in the Visualization Builder.
        
        ![Tableau Agent creating a bar chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_creation_analytics_conversation.png)
4. To return to a previous conversation, click the conversation in the **History** pane.
5. Optionally, reuse the visualization:
    1. Save the visualization for later use.
    2. Add the visualization to a dashboard.

## Tableau Agent—Analytics Authoring Template: Limitations (Beta)

Review these limitations before using the Analytics Authoring template in Tableau Agent:

- Duplicate tables or missing join key relationships can affect the generated assets and the agent's analysis.
- Only bar charts and line charts are currently supported.