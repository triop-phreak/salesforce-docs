---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2890a3deeb177a09124bd6b4a6f8e71164872cc32235a9a1f7afaa442872f6ef
title: Configure the Service Insights Semantic Model and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_service_insights_sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_service_insights_sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67d0fa4f91e41648bd96a3ea6b0b22a86082e7c9097f5f1c345befe034632477
description: The Tableau Next Service Insights Model and Metrics template offers a comprehensive look at your service data with metrics for cases, customer satisfaction, Omni-Channel, service agents, and knowledge. Designed for service managers and stakeholders, this template delivers detailed breakdowns of CSAT and case escalation across various dimensions. By installing the semantic model, you immediately gain access to over 25 pre-configured metrics and more than 100 calculated fields. These insights are essential for continuous service progress monitoring, identifying areas that need improvement, and driving data-informed decisions.
products:
  - Tableau Next
release: "264"
---
# Configure the Service Insights Semantic Model and Metrics

The Tableau Next Service Insights Model and Metrics template offers a comprehensive look at your service data with metrics for cases, customer satisfaction, Omni-Channel, service agents, and knowledge. Designed for service managers and stakeholders, this template delivers detailed breakdowns of CSAT and case escalation across various dimensions. By installing the semantic model, you immediately gain access to over 25 pre-configured metrics and more than 100 calculated fields. These insights are essential for continuous service progress monitoring, identifying areas that need improvement, and driving data-informed decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21431e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 ">To view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 ">To install semantic models in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 ">To install and view Service Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21431e54 ">Service Cloud with the Service Insights App license</td>

          </tr>
        </tbody>
      </table>

This template requires:

- Customer 360 Data Model installed in Data 360
- Service data kit and Service data bundle installed in Data 360
- Service DMOs: Account, Agent Service Presence, Agent Work, Case, Category, Knowledge Article, Knowledge Article Category, Knowledge Article Engagement, Knowledge Article Version, Linked Knowledge Article, Service Presence, Survey, Survey Invitation, Survey Question, Survey Response, Survey Subject, Survey Version, User, and User Group.

This template is designed to work with the Service Insights DMOs, mapping your service data into valuable metrics.

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Service, and select the Service Insights Model and Metrics tile.
    2. Or, from your Tableau Next workspace, click **Add**, and select **Semantic Model**.
        
        ![The semantic model option in the Add dropdown list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_sm_to_workspace.png)
    3. Under Create New, select **From Marketplace**.
        
        ![Create a semantic model from the Marketplace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_sm_from_mrktplc.png)
    4. Select the Service Insights Model and Metrics tile.
        
        ![Select the Service Insights Model and Metrics template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_servinsights_semantic_model_mrktplc_template.png)
2. View the template details and click **Next**.
3. Enter the hourly cost for your service agents in dollars.
4. Click **Next** to start the installation process.

The template checks your org to make sure that all prerequisites and permissions are set up correctly to install the semantic model and its supporting metrics. If the template validation is successful, the installation process begins. If it fails, you’re provided with a list of errors to resolve.

#### See Also

- [_Salesforce Help:_ Measure Success with Service Insights](https://help.salesforce.com/s/articleView?id=service.service_insights_intro.htm&language=en_US)