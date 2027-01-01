---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf36c2e74db151f2daa562240064131ac920bf927338401ed62e72f66668f17
title: Configure a Performance Overview Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_perfoverview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_perfoverview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 060bbfb230a98be07862e6f2ae17c1f71bb1dbe82fbf544502d623c7d79723ff
description: The Performance Overview dashboard template provides a comprehensive view of your key business metrics, helping your teams track progress, identify opportunities, and mitigate risks. It emphasizes a central hero metric, supplemented by supporting data and related metrics. The dashboard is designed for sales, finance, service, and operations teams, delivering real-time insights.
products:
  - Tableau Next
release: "264"
---
# Configure a Performance Overview Dashboard

The Performance Overview dashboard template provides a comprehensive view of your key business metrics, helping your teams track progress, identify opportunities, and mitigate risks. It emphasizes a central hero metric, supplemented by supporting data and related metrics. The dashboard is designed for sales, finance, service, and operations teams, delivering real-time insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57856e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57856e54 ">To create and edit Tableau Next dashboards and view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57856e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

The template is designed to work with an existing semantic model and its metrics to quickly show your performance data in a layout optimized for embedding. Or you can skip the data configuration steps, and just use the selected layout to add your own semantic model and metrics. For more information about creating models and metrics, see [Create Semantic Models and Define Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm.htm&language=en_US).

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Overview, and select the Performance Overview tile.
    2. Or, from a workspace, click **Add**, and select **New Dashboard**.
        
        ![New Dashboard menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_add.png)
    3. To view dashboard templates, select **From Marketplace**.
        
        ![Open the Tableau Next Marketplace with existing templates to create a dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_from_mktplc.png)
    4. Select the Performance Overview template tile, and click **Next**.
        
        ![Tableau Next Marketplace with the Performance Overview template selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_mkpl_perfoverview_template.png)
2. Select the layout for your dashboard and click **Next**.
    
    Use full page if you're embedding the dashboard in a tab. If you’re embedding this dashboard on the Home page, use half page. For embedding into a record page, use compact horizontal or compact vertical. These layouts create dashboards optimized for viewing in headers, footers, or side panels.
3. Configure your data selections and click **Next**.
    
    You can use your own semantic model or skip this step if you don’t have a semantic model yet.
    
    1. To use an existing semantic model, select the model. The selected model is used to populate the remaining configuration questions.
    2. Select up to 3 data fields to use as dashboard filters.
4. Configure your hero metric and up to 4 supporting metrics, then click **Next**.
    
    All selections are optional and can be skipped. Only metrics associated with the selected model are available for selection.
5. Configure any dashboard details to fine-tune your charts and breakdowns. Then, click **Create Dashboard**.
    
    All selections are optional and can be skipped.
    
    1. Select a chart type for your hero metric.
    2. Select a measure for your hero metric chart.
    3. Select a data range for your hero metric.
    4. Select a dimension for grouping your hero metric.
    5. Select a second measure to use in the additional donut chart.
    6. Select a second dimension to use for grouping the additional donut chart.
    7. For the full page layout, select up to 10 fields to use in the breakdown details table.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example A performance overview dashboard with the full page layout.

![An example performance overview dashboard with the full page layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_perfoverview_template.png)

The template generates the dashboard with your configurations, displaying the installation progress. You can close this window at any time; the dashboard installation continues in the background. After installation is complete, give the dashboard a name, make any edits you want, and then save it to your workspace. If you closed the progress window, on completion, a success message with a link to the dashboard displays.