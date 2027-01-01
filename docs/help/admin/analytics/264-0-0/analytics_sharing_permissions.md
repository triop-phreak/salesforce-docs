---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69ddb6d9c60433a21f288acf0a9fe44aac2da027199c45355acdc9707c7557e7
title: User Permissions for Sharing Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/analytics_sharing_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc8c1cd57ac718bb3f3b77a9e2b253fe60b504a0601933978f513c7f97548041
description: Each level of access to a report or dashboard folder consists of a combination of user permissions. As an administrator, you can further fine-tune users’ access to dashboards and reports by assigning or removing one or more permissions.
products:
  - Cross Cloud
release: "264"
---
# User Permissions for Sharing Reports and Dashboards

Each level of access to a report or dashboard folder consists of a combination of user permissions. As an administrator, you can further fine-tune users’ access to dashboards and reports by assigning or removing one or more permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

When enhanced folder sharing is enabled, all users get Viewer access to report and dashboard folders, except users with higher administrative permissions. To give users broader privileges, assign Editor or Manager folder access and give report and dashboard user permissions as needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:41%">
          <col style="width:59%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>User Permission</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create and Customize Dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create, edit, and delete dashboards in the My Personal Dashboards folder.
              Create dashboards and save to any shared folder if sharing rights allow.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create and Customize Reports</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create, edit, and delete reports in the My Personal Custom Reports folder.
              Create reports and save to any shared folder if sharing rights allow.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create Dashboard Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create dashboard folders and manage them if sharing rights allow.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create Report Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Create report folders and manage them if sharing rights allow.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Edit My Dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Edit, move, save, and delete dashboards that you created in shared
              folders.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Edit My Reports</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Edit, move, save, and delete reports that you created in shared
              folders.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Manage All Private Reports and Dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Allow user to delete reports and dashboards from personal or private
              folders.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Dashboards in Public Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Create, edit, and delete dashboards,<sup>1</sup> and manage their sharing in
                all public dashboard folders. This permission does not extend to others’
                personal folders. This permission allows users to edit and share dashboards in all
                folders, including hidden folders. They also get these permissions:</p>
              <ul>
                <li>Create and Customize Dashboards</li>
                <li>Create Dashboard Folders</li>
                <li>Edit My Dashboards</li>
                <li>View Dashboards in Public Folders</li>
              </ul>
              <p style="margin-bottom:0;">(<span id="analytics_sharing_permissions__edit_dynamic_dashboard_foldersharing"><a name="analytics_sharing_permissions__edit_dynamic_dashboard_foldersharing"><!-- --></a><sup>1</sup> To edit a dynamic
                  dashboard, users also need Manage Dynamic Dashboards and View My Team’s
                  Dashboards permissions.</span>)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Reports in Public Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Create, edit, and delete reports, and manage their sharing in all public report
                folders. This permission does not extend to others’ personal folders. This
                permission allows users to edit and share reports in all folders, including hidden
                folders. They also get these permissions:</p>
              <ul>
                <li>Create and Customize Reports</li>
                <li>Create Report Folders</li>
                <li>Edit My Reports</li>
                <li>View Reports in Public Folders</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">View Dashboards in Public Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">View dashboards in public dashboard folders. This permission does not extend to
              others’ personal folders.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">View Reports in Public Folders</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">View reports in public report folders. This permission provides read access to
              hidden report folders and does not extend to others’ personal folders.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Compare Access Levels for Report and Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_access_chart.htm&release=264.0.0&type=5 "Use this chart for a quick view of what Viewer, Editor, and Manager access enables users to do with enhanced folder sharing for report and dashboard folders.")