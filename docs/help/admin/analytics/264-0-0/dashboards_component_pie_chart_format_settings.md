---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7eb07533ffbb0a27a51f163faf285b19f1b0c7e9b4621d8ee27800bb4f04af0
title: Formatting Settings for Pie and Donut Dashboard Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_pie_chart_format_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_pie_chart_format_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f41046a8a205d78de16b53b45a4f6a1db874e4b6c34db3488e94bfce98e8ed16
description: A pie chart is good for showing the relative shares of different quantities. Use the formatting tab to choose how to configure and label the divisions in your pie chart.
products:
  - Cross Cloud
release: "264"
---
# Formatting Settings for Pie and Donut Dashboard Components

A pie chart is good for showing the relative shares of different quantities. Use the formatting tab to choose how to configure and label the divisions in your pie chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80261e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">To create dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">To edit and delete dashboards that you created:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">To edit and delete dashboards that you created in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">Edit My Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">To edit and delete dashboards that you didn’t create in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">Manage Dashboards in Public Folders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80261e77 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

 
| Setting | Description |
| --- | --- |
| Sort Rows By | Choose a sorting element to determine what element you want displayed first in the horizontal axis of any horizontal chart or the vertical axis of any vertical chart. For a table, choose the sort order for the default two-column table to be ascending or descending by row labels or values. |
| Maximum Values Displayed | Set the maximum number of elements to include in the top-level grouping of the horizontal axis of a horizontal chart, vertical axis of a vertical chart, or selected axis of a stacked bar chart. For a table, set the maximum number of rows to include. For example, if you want to list only your top five salespeople, create an opportunity report that lists total opportunity amounts by owner and enter 5 in this field. |
| Legend Position | Choose a place to display the legend in relation to your chart. |
| Combine Small Groups into “Others” | Combine all groups less than or equal to 3% of the total into a single “Others” wedge or segment. Deselect to show all values individually on the chart. This only applies to pie, donut, and funnel charts. This option is on by default for pie and donut charts, and off for funnel. |
| Show Values | Display the values of individual records or groups on the chart. This only applies to certain chart types. |
| Show % | Display the percentage value for each wedge of pie and donut charts. |
| Enable Hover | Display values, labels, and percentages when hovering over charts. Hover details depend on chart type. Percentages apply to pie, donut, and funnel charts only. Hover is disabled if your chart has more than 200 data points. |
| Show Total | Display the total value for the chart. For a table, include the sum total for number and currency summary fields. |