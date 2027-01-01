---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d04317fc0392e5176ea75b861408fefb95d7a9ec8b3f28ff092eacfa2aea07d
title: Data Settings for Dashboard Scatter Chart Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_scatter_chart_data_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_scatter_chart_data_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f31010b98f7b601c3aa199f76f74035bea393803fbc25bdca43cf76971668ec
description: Scatter charts are useful to show one or two groups of report data plus summaries. These data settings for the scatter chart are available in the dashboard component editor under Component Data.
products:
  - Cross Cloud
release: "264"
---
# Data Settings for Dashboard Scatter Chart Components

Scatter charts are useful to show one or two groups of report data plus summaries. These data settings for the scatter chart are available in the dashboard component editor under **Component Data**.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Legacy Folder Sharing and Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79718e86">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">To create dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">To edit and delete dashboards that you created:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">To edit and delete dashboards that you created in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">Edit My Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">To edit and delete dashboards that you didn’t create in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">Manage Dashboards in Public Folders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79718e86 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

Group and set the scale to help users make sense of the data you are displaying.

 
| Setting | Description |
| --- | --- |
| Plot By | Choose the grouping to display on your chart. To always use the first grouping or use what’s in the source report’s chart, pick **Auto**. |
| X Axis | Choose the values to display on the horizontal axis. |
| Y Axis | Choose what values to display on the vertical axis of your bar, column, scatter, or line chart. Depending on the chart type, axis values can be summary fields or groupings. To use the second grouping or summary field defined in the source report’s chart, select **Auto**. When the source report has a chart, Auto picks the values used by the chart. If the Y-axis corresponds to a custom summary formula that has the Where Will this Formula Be Displayed? option set to a grouping level other than All summary levels, then the X-axis and Groupings selection must correspond to that custom summary formula's grouping level. |
| Group By | Choose how to group information on your chart. This option is available only if the underlying report has more than one grouping. To use the second grouping or summary field defined in the source report’s chart, select **Auto**. |
| Display Units | Change the measure for values displayed on the Y-axis of the chart. |
| Drill Down | Select where users go when they click the chart. Options include the source report, the filtered source report, record detail page, or a URL you specify. Filtered report and record detail page options are unavailable when the chart has more than 200 values. |

#### See Also

- [Scatter Charts](https://help.salesforce.com/s/articleView?id=analytics.chart_scatter.htm&release=264.0.0&type=5 "Use scatter charts to show meaningful information using one or two groups of report data plus summaries.")
- [Modify a Dashboard Component in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboard_builder_component_editor.htm&release=264.0.0&type=5 "A dashboard component is a visual representation of the data in a report. You can change where the component’s data comes from, what the data looks like in the component, and what kind of component it is.")
- [Formatting Settings for Dashboard Scatter Chart Components](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_scatter_chart_format_settings.htm&release=264.0.0&type=5 "Scatter charts are useful to show one or two groups of report data plus summaries. These settings for the scatter chart are available in the dashboard component editor under Formatting.")