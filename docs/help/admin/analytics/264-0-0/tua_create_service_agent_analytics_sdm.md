---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a6ac7dfef7fe1863167244a99d3a5d8e71bab5c6ecc41085ec206e4d8217d1
title: Configure the Service Agent Analytics Semantic Model and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_service_agent_analytics_sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_service_agent_analytics_sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeec94a4e1519c3f36b5b1fd3dc472dd0dad5c8a9adfe26db44cc821188fb9e2
description: The Tableau Next Service Agent Model and Metrics template is designed to enhance service agent performance and conversation metric tracking. It helps you optimize agents by providing a tailored set of data. The template installs the semantic model, 14 pre-configured metrics, and over 30 calculated fields. These insights offer a detailed analysis of agent sessions across various dimensions, enabling data-driven decisions, improving agent quality, and identifying specific areas for agent improvement.
products:
  - Tableau Next
release: "264"
---
# Configure the Service Agent Analytics Semantic Model and Metrics

The Tableau Next Service Agent Model and Metrics template is designed to enhance service agent performance and conversation metric tracking. It helps you optimize agents by providing a tailored set of data. The template installs the semantic model, 14 pre-configured metrics, and over 30 calculated fields. These insights offer a detailed analysis of agent sessions across various dimensions, enabling data-driven decisions, improving agent quality, and identifying specific areas for agent improvement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61534e53">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 ">To view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 ">To install semantic models in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 ">To install and view Service Agent Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61534e53 ">Agentforce Service Agent Configuration permission set</td>

          </tr>
        </tbody>
      </table>

This template requires:

- Installation and set up the Agentforce Analytics Foundations. For more information, see [Set Up Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&language=en_US) . These steps include installing the required data kit and enabling session tracing.
- A minimum of one Service Agent.
- AI Agent DMOs: AI Agent Interaction, AI Agent Interaction Message, AI Agent Interaction Step, AI Agent Moment, AI Agent Moment Interaction, AI Agent Session, AI Agent Session Participation, AI Agent Tag, AI Agent Tag Association, AI Agent Tag Definition, and AI Agent Tag Definition Usage.

This template is designed to work with the AI Agent DMOs, mapping your Agentforce analytics data for use in insights.

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Service, and select the Service Agent Model and Metrics tile.
    2. Or, from your Tableau Next workspace, click **Add**, and select **Semantic Model**.
        
        ![The semantic model option in the Add dropdown list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_sm_to_workspace.png)
    3. Under Create New, select **From Marketplace**.
        
        ![Create a semantic model from the Marketplace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_sm_from_mrktplc.png)
    4. Select the Service Agent Model and Metrics tile.
        
        ![Select the Service Agent Model and Metrics template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_servagent_semantic_model_mrktplc_template.png)
2. View the template details and click **Next**.
3. Select the data space for the semantic model.
4. Click **Next** to start the installation process.

The template checks your org to make sure that all prerequisites and permissions are set up correctly to install the semantic model and its supporting metrics. If the template validation is successful, the installation process begins. If it fails, you’re provided with a list of errors to resolve.

#### See Also

- [_Salesforce Help:_ Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&language=en_US)