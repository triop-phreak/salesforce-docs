---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e98942b092ae4f2132f917118a1c6970812d34f580b146767a21a621788b5ef2
title: Data Settings for Dashboard Line Chart Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_line_chart_data_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_line_chart_data_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4c9707027f31f21c568d53c003494214e09cb7a11362f7b3419520a4ce8f649
description: Line charts are useful for showing data over time.
products:
  - Cross Cloud
release: "264"
---
# Data Settings for Dashboard Line Chart Components

Line charts are useful for showing data over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26369e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">To create dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">To edit and delete dashboards that you created:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">To edit and delete dashboards that you created in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">Edit My Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">To edit and delete dashboards that you didn’t create in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">Manage Dashboards in Public Folders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26369e77 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

For example, to see the numbers of leads created each month in a report, set record count as the Y-axis and created month for the X-axis. The chart displays a line connecting the record count totals for each month.

 
| Setting | Description |
| --- | --- |
| Y-Axis | Choose what values to display on the vertical axis of your bar, column, scatter, or line chart. Depending on the chart type, axis values can be summary fields or groupings. To use the second grouping or summary field defined in the source report’s chart, select Auto. When the source report has a chart, Auto picks the values used by the chart. If the Y-axis corresponds to a custom summary formula that has the Where Will this Formula Be Displayed? option set to a grouping level other than All summary levels, then the X-axis and Groupings selection must correspond to that custom summary formula's grouping level. |
| X-Axis | Choose what values to display on the horizontal axis of your bar, column, scatter, or line chart. Depending on the chart type, axis values can be summary fields or groupings. To use the second grouping or summary field defined in the source report’s chart, select Auto. When the source report has a chart, Auto picks the values used by the chart. If the X-axis corresponds to a custom summary formula that has the Where Will this Formula Be Displayed? option set to a grouping level other than All summary levels, then the Y-axis and Groupings selection must correspond to that custom summary formula's grouping level. |
| Group By | Choose how to group information on your chart. This option is available only if the underlying report has more than one grouping. To use the second grouping or summary field defined in the source report’s chart, select **Auto**. |
| Combination Chart | Select this option to plot additional values on this chart. The chart type you chose must allow combination charts. |
| Display Units | Choose a scale for displaying your chart values. For table components, this setting applies only to the first column. For best results, choose Auto to let Salesforce select appropriate units. |
| Drill Down to | Select where users go when they click a dashboard component: the full source report for the dashboard component; the source report filtered by the group, X-axis value, or legend entry they clicked; the detail page for a chart or table element, axis value, or legend entry; or a URL that you specify. (You can't use URLs that begin with “mailto:” or “javascript:”.) Filtered and record detail page drill-down are disabled when viewing dashboard charts with more than 200 values. |

#### See Also

- [Formatting Settings for Dashboard Line Chart Components](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_line_chart_format_settings.htm&release=264.0.0&type=5 "Line charts are useful for showing data over time. Use sorting and scale to help your users make sense of the data on your line chart.")