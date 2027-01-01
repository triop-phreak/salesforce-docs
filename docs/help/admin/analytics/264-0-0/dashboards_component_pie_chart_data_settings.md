---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f38dbf1f796b45616e34fc31cca5e48dd5c47a8a2f8d66207dc637b6feab7d03
title: Data Settings for Dashboard Pie and Donut Chart Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_pie_chart_data_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_pie_chart_data_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bbc926631a9b131ef5d84e14c5fefea930f8b04260feb2c7fc10b70b76dfb71
description: A pie chart or a donut chart is good for showing the relative shares of different quantities. Use the component data tab to select the values your pie or donut chart will compare.
products:
  - Cross Cloud
release: "264"
---
# Data Settings for Dashboard Pie and Donut Chart Components

A pie chart or a donut chart is good for showing the relative shares of different quantities. Use the component data tab to select the values your pie or donut chart will compare.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70489e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">To create dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">To edit and delete dashboards that you created:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">To edit and delete dashboards that you created in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">Edit My Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">To edit and delete dashboards that you didn’t create in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">Manage Dashboards in Public Folders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70489e77 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

Use a pie chart when you have multiple groupings and want to show the proportion of a single value for each grouping against the total.

For example, to see the breakdown of your case queue by case status in a report, set record count for Values and status for Wedges. The chart displays a circle made up of wedges, each wedge representing the cases in a case status.

 
| Setting | Description |
| --- | --- |
| Values | Choose what to display as values for your pie chart, donut chart, funnel chart, gauge, or metric. To use the second grouping or summary field defined in the source report’s chart, select **Auto**. When the source report has a chart, Auto picks the values used by the chart. In gauges and metrics, Auto shows the value of the first summary field. |
| Wedges | Choose what to display as wedges for your pie or donut chart. To use the second grouping or summary field defined in the source report’s chart, select **Auto**. When the source report has a chart, Auto picks the values used by the chart. |
| Display Units | Choose a scale for displaying your chart values. For table components, this setting applies only to the first column. For best results, choose **Auto** to let Salesforce select appropriate units. |
| Drill Down to | Select where users go when they click a dashboard component: the full source report for the dashboard component; the source report filtered by the group, X-axis value, or legend entry they clicked; the detail page for a chart or table element, axis value, or legend entry; or a URL that you specify. (You can't use URLs that begin with “mailto:” or “javascript:”.) Filtered and record detail page drill-down are disabled when viewing dashboard charts with more than 200 values. |

#### See Also

- [Formatting Settings for Pie and Donut Dashboard Components](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_pie_chart_format_settings.htm&release=264.0.0&type=5 "A pie chart is good for showing the relative shares of different quantities. Use the formatting tab to choose how to configure and label the divisions in your pie chart.")