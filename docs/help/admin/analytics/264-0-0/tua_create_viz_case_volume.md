---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 884fd0945dbb50a97daf7e3d187c8720a36c86993e144eeb0d71e219598447ea
title: Configure a Case Volume Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_case_volume.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_case_volume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6779da089757f67840f0130eeef40cade0632cf4d79f335b7e2b828e26eef14e
description: The Tableau Next Case Volume visualization template provides instant insights to track and optimize the total case volume across different origins and timelines. This visualization uses the data from the Service Insights semantic model. Designed to allow analysts to visualize their data instantly and provide stakeholders with actionable insights, bypassing the time-consuming process of manual configuration and complex data modeling.
products:
  - Tableau Next
release: "264"
---
# Configure a Case Volume Visualization

The Tableau Next Case Volume visualization template provides instant insights to track and optimize the total case volume across different origins and timelines. This visualization uses the data from the Service Insights semantic model. Designed to allow analysts to visualize their data instantly and provide stakeholders with actionable insights, bypassing the time-consuming process of manual configuration and complex data modeling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29830e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 ">To view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 ">To install semantic models in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 ">To install and view Service Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29830e54 ">Service Cloud with the Service Insights App license</td>

          </tr>
        </tbody>
      </table>

This template requires:

- Customer 360 Data Model installed in Data 360
- Service data kit and Service data bundle installed in Data 360
- Service DMOs: Account, Agent Service Presence, Agent Work, Case, Category, Knowledge Article, Knowledge Article Category, Knowledge Article Engagement, Knowledge Article Version, Linked Knowledge Article, Service Presence, Survey, Survey Invitation, Survey Question, Survey Response, Survey Subject, Survey Version, User, and User Group.

This template is designed to work with the Service Insights DMOs, mapping your service data directly into this visualization.

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Case, and select the Case Volume tile.
    2. Or, from a workspace, click **Add**, and select **Visualization**.
        
        ![Add Visualization option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_viz_add.png)
    3. To view visualization templates, select **From Marketplace**.
        
        ![Open the Tableau Next Marketplace with existing templates to create a visualization.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_viz_from_mktplc.png)
    4. Select the Case Volume template tile and click **Next**.
        
        ![Tableau Next Marketplace with the Case Volume template selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_viz_mkpl_case_volume_template.png)
2. View the template details and click **Next**.
3. Enter the hourly cost for your service agents in dollars.
4. Click **Next** to start the installation process.

The template checks your org to make sure that all prerequisites and permissions are set up correctly to install the visualization. If the template validation is successful, the installation process begins. If it fails, you’re provided with a list of errors to resolve.