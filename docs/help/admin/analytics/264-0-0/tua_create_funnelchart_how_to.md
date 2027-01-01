---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfe36391849fd71ed285b71208bbf94f51a4b2c0e9a11330c248bb7da9ae657f
title: Create a Funnel Chart to Show Value Drop-Offs Across Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_funnelchart_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_funnelchart_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80779319b355c3633e0ca28994ee5aa3904de4da5be08e5b33c9c04e59575f61
description: In Tableau Next, you can quickly surface patterns as your data moves through a process or workflow with funnel charts. Compare conversion from one stage to the next and spot bottlenecks in business operations to prioritize areas for improvement and efficiency gains. For example, analyze how opportunities move through your sales stages in a funnel chart to pinpoint the stages where opportunities need attention first.
products:
  - Tableau Next
release: "264"
---
# Create a Funnel Chart to Show Value Drop-Offs Across Stages

In Tableau Next, you can quickly surface patterns as your data moves through a process or workflow with funnel charts. Compare conversion from one stage to the next and spot bottlenecks in business operations to prioritize areas for improvement and efficiency gains. For example, analyze how opportunities move through your sales stages in a funnel chart to pinpoint the stages where opportunities need attention first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7281e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7281e56 ">To create Tableau Next visualizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7281e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Show Me pane in your visualization, click the ![Funnel chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_funnel_icon.png) thumbnail.
    
    The Show Me pane shows you the minimum required fields for the chart type: one measure and one dimension. It also shows the effects that Tableau Next applies automatically to this chart type.
2. Double-click or drag a measure field, such as **Count of Opportunities**, onto **Columns**.
3. To show opportunities by stage, double-click or drag **Opportunity Stage** onto **Rows**.
4. To sort stages by value in descending order, click ![Tableau Next Widget toolbar descending order option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_widgetdescendingorder.png) in the widget toolbar.
5. Drag the same dimension onto the **Color** encoding to differentiate values more easily.
6. Apply your changes.

![Waterfall chart that shows how each business region contributes to total profit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_funnel_chart.png)