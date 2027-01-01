---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec3ebc190cd23502dea4332975dbc5f0e5853d6841b0ac4d460301f3dffc5f17
title: Configure a C360 Metrics Overview Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_c360metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_c360metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03ed3f50804009ad95ea7cf0fdb8a48963a42a20d0179301252e2a6f4480da9f
description: The C360 Metrics Overview dashboard template provides a comprehensive overview of your key performance indicators (KPIs) relevant to C360 features. The dashboard is designed for program managers and stakeholders, offering a detailed breakdown of performance across various dimensions. It enables progress monitoring, identifying areas for improvement, and making data-driven decisions.
products:
  - Tableau Next
release: "264"
---
# Configure a C360 Metrics Overview Dashboard

The C360 Metrics Overview dashboard template provides a comprehensive overview of your key performance indicators (KPIs) relevant to C360 features. The dashboard is designed for program managers and stakeholders, offering a detailed breakdown of performance across various dimensions. It enables progress monitoring, identifying areas for improvement, and making data-driven decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59855e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59855e54 ">To create and edit Tableau Next dashboards and view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59855e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

This template is designed to work with a data model that incorporates data from multiple parts of your business, like sales, service, marketing, and commerce. Or skip the data configuration steps, and just select this layout to add a data model and metrics manually. For more information about creating models and metrics, see [Create Semantic Models and Define Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm.htm&language=en_US).

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter C360, and select the C360 Metrics Overview tile.
    2. Or, from a workspace, click **Add**, and select **New Dashboard**.
        
        ![New Dashboard menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_add.png)
    3. To view dashboard templates, select **From Marketplace**.
        
        ![Open the Tableau Next Marketplace with existing templates to create a dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_from_mktplc.png)
    4. Select the C360 Metrics Overview template tile and click **Next**.
        
        ![Tableau Next Marketplace with the C360 Metrics Overview template selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_mkpl_c360_template.png)
2. Select a layout for your dashboard, based on where you want to embed it in your flow, and click **Next**.
    
    Use full page if you're embedding in a tab. For embedding into a record page, use Compact Horizontal or Compact Vertical. These layouts create dashboards optimized for viewing in headers, footers, or side panels.
3. Configure your data selections and click **Next**.
    
    You can use your own semantic model or skip this step if you don’t have a semantic model yet.
    
    1. To use an existing semantic model, select the model. The selected model is used to populate the remaining configuration questions.
    2. Select up to 5 data fields to use as dashboard filters.
4. Configure the metrics and breakdowns for the sections of your dashboards. Then, click **Create Dashboard**.
    
    All selections are optional and can be skipped. You can configure a minimum of 1 section and a maximum of 4 sections. On a full page layout, these are collapsible sections and for ‌compact layouts, these are separate dashboard pages. Only metrics associated with the selected model are available for selection.
    
    1. For each section, define a title, like Sales or Service.
    2. Select up to 4 metrics related to your section title.
    3. Repeat these steps for each section.
        
        As you complete a section, the options for the next section appear. Simply skip a section if you don’t want to add it.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example A C360 Metrics Overivew dashboard with the full page layout.

![An example C360 dashboard with the full layout and multiple sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_c360_template.png)

The template generates the dashboard with your configurations, displaying the installation progress. You can close this window at any time; the dashboard installation continues in the background. After installation is complete, give the dashboard a name, make any edits you want, and then save it to your workspace. If you closed the progress window, on completion, a success message with a link to the dashboard displays.