---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9a9771e0f6d2c9c202f8a56a39ad7b0fbbe9d74a1f47f4d479478367e5df5e1
title: Formatting Settings for Dashboard Gauge Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_component_gauge_format_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_gauge_format_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8e5bb654c1e57f361645e69d7c6ae12ffa1a1347653951b6d9121ef5efdab35
description: Set the breakpoints and colors on your gauge component to help users interpret the current value of the field you are tracking.
products:
  - Cross Cloud
release: "264"
---
# Formatting Settings for Dashboard Gauge Components

Set the breakpoints and colors on your gauge component to help users interpret the current value of the field you are tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53464e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">To create dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">To edit and delete dashboards that you created:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">Run Reports AND Create and Customize Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">To edit and delete dashboards that you created in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">Edit My Dashboards</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">To edit and delete dashboards that you didn’t create in public folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">Manage Dashboards in Public Folders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">To create, edit, and delete dynamic dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53464e77 ">Manage Dynamic Dashboards</td>

        </tr>
      </tbody>
    </table>

Optionally, set conditional highlighting by defining up to three value ranges and colors. You need to also set the minimum and maximum for the scale. You must set highlighting to follow a component and receive alerts in your Chatter feed when the value crosses a threshold.

 
| Setting | Description |
| --- | --- |
| Minimum | The lowest value on the chart. |
| Low Range Color | Select a color to represent the low range, up to the first breakpoint. |
| Breakpoint 1 | The value that separates the low and mid range colors on the dashboard. |
| Middle Range Color | Select a color to represent the middle range, between the first and second breakpoints. |
| Breakpoint 2 | The value that separates the middle and high range colors on the dashboard. |
| High Range Color | Select a color to represent the high range, above the second breakpoint. |
| Maximum | The highest value on the chart. |
| Show % | Display the percentage value for each wedge of pie and donut charts, or for each segment of funnel charts. On a gauge, show the percentage value of the point where the needle is pointing. |
| Show Total | Display the total value for the chart. For a table, include the sum total for number and currency summary fields. |

#### See Also

- [Modify a Dashboard Component in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboard_builder_component_editor.htm&release=264.0.0&type=5 "A dashboard component is a visual representation of the data in a report. You can change where the component’s data comes from, what the data looks like in the component, and what kind of component it is.")