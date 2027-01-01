---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd2e735d80df16d604d5a45f94d5d05bda9cbdae85d6d1d3e620711efb6bc61f
title: Edit Dashboards in Accessibility Mode in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3dede934e0264a66902ffae0b2d5a2b6c1b6f8e6794f44f394cd1c1a696acb2
description: In Salesforce Classic, you can edit dashboards in Accessibility mode.
products:
  - Cross Cloud
release: "264"
---
# Edit Dashboards in Accessibility Mode in Salesforce Classic

In Salesforce Classic, you can edit dashboards in Accessibility mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23277e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">To edit and delete dashboards that you created:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">Run Reports AND Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">To edit and delete dashboards that you created in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">Edit My Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">To edit and delete dashboards that you didn’t create in public folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">Manage Dashboards in Public Folders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23277e79 ">Manage Dynamic Dashboards</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)

Important This topic applies only if you're _not_ using the dashboard builder. Dashboard builder is a drag-and-drop interface for creating and modifying dashboards.

A dashboard shows data from source reports as visual components, which can be charts, gauges, tables, metrics, or Visualforce pages. To customize a dashboard, view it and click **Edit**.

From the Dashboard Edit page, you can:

- See the running user for the dashboard in the Displaying data as field.
- Click **Dashboard Properties** to change the title, folder, running user, and more.
- Click **Done** to view the dashboard. All changes you make to the dashboard are saved as you make them.
- Click the **Delete** button to delete the entire dashboard.
- Click **Add Component** in any column.
- Click **Narrow**, **Medium**, or **Wide** to set a column's width. If your component is a pie or donut chart with Show Values or Show Percentages enabled and Legend Position set to Right, the dashboard column width must be Wide for values and percentages to show on the dashboard.
- Click **Edit** to modify component properties like the component type, display units, source report, and more.
- Click **Delete** to remove a component from the dashboard. Deleted components don't get stored in the Recycle Bin.
- Click a dashboard component or its elements to drill down to the source report, filtered report, record detail page, or other URL. If you drill down on a filtered component, the dashboard filters are applied to the source report.

1. **[Set Dashboard Properties in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.dashboards_setting_properties.htm&release=264.0.0&type=5)**  
    Edit dashboard properties like visibility and preview settings.
2. **[Add and Edit Dashboard Components in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.dashboards_components.htm&release=264.0.0&type=5)**  
    Use the information in this topic if you are adding dashboard components in accessibility mode.
3. **[Dashboard Component Properties in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.dashboards_component_properties.htm&release=264.0.0&type=5)**  
    View detailed information about dashboard components.

#### See Also

- [Add and Edit Dashboard Components in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.dashboards_components.htm&release=264.0.0&type=5 "Use the information in this topic if you are adding dashboard components in accessibility mode.")
- [Build a Salesforce Classic Dashboard](https://help.salesforce.com/s/articleView?id=analytics.dashboards_create.htm&release=264.0.0&type=5 "Build a dashboard to provide a graphical view of the data in your reports.")
- [Set Dashboard Properties in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.dashboards_setting_properties.htm&release=264.0.0&type=5 "Edit dashboard properties like visibility and preview settings.")