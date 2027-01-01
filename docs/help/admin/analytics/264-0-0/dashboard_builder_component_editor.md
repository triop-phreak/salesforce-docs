---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43c84bcaf45c455e02400716d9395a32f1dad9355f0999812526b033dd00b4f3
title: Modify a Dashboard Component in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboard_builder_component_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboard_builder_component_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51153aea7b1ef51c561b39f777c8b77d428565530e050bd58b6fa586da89d3dd
description: A dashboard component is a visual representation of the data in a report. You can change where the component’s data comes from, what the data looks like in the component, and what kind of component it is.
products:
  - Cross Cloud
release: "264"
---
# Modify a Dashboard Component in Salesforce Classic

A dashboard component is a visual representation of the data in a report. You can change where the component’s data comes from, what the data looks like in the component, and what kind of component it is.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44138e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44138e82 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

Dashboard builder is a drag-and-drop interface for creating and modifying dashboards. Drop and click to rearrange components on the dashboard. Hover details and drill-down are available when you view and not when you edit a dashboard.

1. **[Make Fields Available in a Dashboard Component](https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_how_make_field_available_in_component.htm&release=264.0.0&type=5)**  
    Make more fields available for a dashboard component by adding them to the source report chart.
2. **[Choose Where Users Go When Clicking a Dashboard Component](https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_how_control_where_users_go.htm&release=264.0.0&type=5)**  
    You can edit a dashboard component so that when users click the component, they can drill down to the source report, filtered report, record detail page, or other URL.
3. **[Custom Four-Column Table](https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_how_to_create_4_column_table.htm&release=264.0.0&type=5)**  
    Table visuals are useful to list values of several items against some criteria. The fields you add to the source report chart are the ones available for the table columns in dashboards.
4. **[Dashboard Component Types](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_types.htm&release=264.0.0&type=5)**  
    Dashboard components can be charts, tables, gauges, metrics, or other components that you can create with VisualForce.
5. **[Chart Types](https://help.salesforce.com/s/articleView?id=analytics.chart_types.htm&release=264.0.0&type=5)**  
    You can show data in reports and dashboards in the form of bars, columns, lines, shapes, or other elements. Which is right depends on what the data is about and what you want to show with it.
6. **[Data Settings for Dashboard Chart Components](https://help.salesforce.com/s/articleView?id=analytics.chart_data_settings.htm&release=264.0.0&type=5)**  
    Choose the data you want to show on your report or dashboard chart. The chart automatically selects groupings and summary values from your report. You can override some of those choices to focus on the data you need to share.
7. **[Visual Settings for Dashboard Chart Components](https://help.salesforce.com/s/articleView?id=analytics.chart_visual_settings.htm&release=264.0.0&type=5)**  
    Choose the type of chart that fits the data you are sharing, then apply the visual settings that will communicate the data most effectively.

#### See Also

- [Add a Dashboard Filter](https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_editing.htm&release=264.0.0&type=5 "To create a dashboard filter, select a field that contains the information that you want to filter, then specify the values that you want your filter to match.")