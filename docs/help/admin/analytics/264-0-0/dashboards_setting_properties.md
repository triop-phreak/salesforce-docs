---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fec3bf06f78a627eb138bfe289dd9d29889b5fcffda739dd998b793d6350ee56
title: Set Dashboard Properties in Accessibility Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_setting_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_setting_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb1b787463f3f67674bb9b0eb8f607bfd531aa98f3baf26f3149e1e6de507ecc
description: Edit dashboard properties like visibility and preview settings.
products:
  - Cross Cloud
release: "264"
---
# Set Dashboard Properties in Accessibility Mode

Edit dashboard properties like visibility and preview settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41716e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 ">To create dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Run Reports AND Create and Customize Dashboards</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 ">To create, edit, and delete dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Manage Dynamic Dashboards</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 ">To enable choosing a different running user for the dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41716e79 "><span id="dashboards_setting_properties__PermViewMyTeamsDashboards"><a name="dashboards_setting_properties__PermViewMyTeamsDashboards"><!-- --></a>View My Team's Dashboards</span> OR <span id="dashboards_setting_properties__PermViewAllData"><a name="dashboards_setting_properties__PermViewAllData"><!-- --></a>View All Data</span></td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_important.png)

Important This topic applies only if you're _not_ using the dashboard builder. Dashboard builder is a drag-and-drop interface for creating and modifying dashboards.

1. Edit a dashboard and click **Dashboard Properties**.
2. Enter a title and description for the dashboard. If you have the “Customize Application” permission, enter a unique name to be used by the API and managed packages.
3. Select the number of columns for this dashboard. Each dashboard can have two or three columns. Before removing a column, move its components to another column; otherwise, they're not visible.
4. Select a folder to store the dashboard. The folder should be accessible by all of your intended viewers.
5. Choose the Dashboard Running User to set visibility settings for the dashboard.
6. Select Run as specified user and set the Running User field to show all dashboard users the same data, regardless of their personal security settings. If you don’t have “View All Data,” you can only choose yourself.
7. Select Run as logged-in user to show data to each user according to his or her access level.
8. Set the View Edit Page as field to preview the dashboard edit page from the point of view of the selected user.
    
    If you have the “View My Team's Dashboards” or “View All Data” permission, select Let authorized users change running user to enable those with permission to change the running user on the dashboard edit page. Users with “View My Team's Dashboards” can view the dashboard as any user below them in the role hierarchy. Users with “View All Data” can edit the dashboard and view it as any user in their organization.
9. Under Component Settings, select the title color and size, text color, and background fade. If you don't want a gradient, choose the same color for both Starting Color and Ending Color.
10. Click **Save**.

#### See Also

- [Create a Dynamic Dashboard in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_setting_up.htm&release=264.0.0&type=5 "To provide individualized views of data, create a dynamic dashboard.")
- [Configure Dashboard Data Visibility in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.dashboards_select_running_user.htm&release=264.0.0&type=5 "To specify which data to display in a dashboard, select a running user.")