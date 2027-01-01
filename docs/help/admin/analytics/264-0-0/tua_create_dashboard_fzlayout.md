---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b64043325fa47b5f0968bd317f39c5443dfa6cc6f8d6c364d95aec835a229d50
title: Configure a F/Z Layout Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_fzlayout.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_fzlayout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e46ad6cb883882d3f86f4ac572ec916d1daf94c09863727ccca39123a06130eb
description: The F/Z Layout dashboard template is designed to show your data insights using proven eye-tracking principles. The layout guides your users naturally through the dashboard content for maximized comprehension. You can select the z-pattern layout for high-impact visuals or the f-pattern layout for text-heavy content.
products:
  - Tableau Next
release: "264"
---
# Configure a F/Z Layout Dashboard

The F/Z Layout dashboard template is designed to show your data insights using proven eye-tracking principles. The layout guides your users naturally through the dashboard content for maximized comprehension. You can select the z-pattern layout for high-impact visuals or the f-pattern layout for text-heavy content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17162e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17162e54 ">To create and edit Tableau Next dashboards and view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17162e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

The template is made to work with an existing semantic model and its metrics to quickly show your existing assets in the predefined layout. You can also just select a layout and skip the data configuration steps, giving yourself a layout to manually add a semantic model and metrics. For more information about creating models and metrics, see [Create Semantic Models and Define Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm.htm&language=en_US).

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Layout, and select the F/Z Layout tile.
    2. Or, from a workspace, click **Add**, and select **New Dashboard**.
        
        ![New Dashboard menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_add.png)
    3. To view dashboard templates, select **From Marketplace**.
        
        ![Open the Tableau Next Marketplace with existing templates to create a dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_from_mktplc.png)
    4. Select the F/Z Layout template tile, and click **Next**.
        
        ![Tableau Next Marketplace with the F/Z Layout template selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_mkpl_fzlayout_template.png)
2. Select the layout for your dashboard and click **Next**.
    
    The Z Layout displays metrics horizontally, while the F Layout displays them vertically.
3. Configure your data selections and click **Next**.
    
    You can use your own semantic model or skip this step if you don’t have a semantic model yet.
    
    1. To use an existing semantic model, select the model. The selected model is used to populate the remaining configuration questions.
    2. Select up to 6 data fields to use as dashboard filters.
4. Configure any dashboard details to fine-tune your charts and breakdowns. Then, click **Create Dashboard**.
    
    All selections are optional and can be skipped. Only metrics associated with the selected model are available for selection.
    
    1. Select up to 6 metrics to display on the dashboard.
    2. Select a measure to use as the line value in the line chart.
    3. Select a date to use as the range in the line chart.
    4. Select a dimension to use for defining the data groups in the line chart.
    5. Select a metric to use for the breakdown details.
        
        We recommend using a different metric than selected before to avoid repeating data.
    6. Select up to 3 fields to use as breakdown fields.
    7. Select up to 10 fields to use in the breakdown details table.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_example.png)

Example A Z layout dashboard

![An example Z layout dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_zlayout_template.png)

An F layout dashboard

![An example F layout dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_flayout_template.png)

The template generates the dashboard with your configurations, displaying the installation progress. You can close this window at any time; the dashboard installation continues in the background. After installation is complete, give the dashboard a name, make any edits you want, and then save it to your workspace. If you closed the progress window, on completion, a success message with a link to the dashboard displays.