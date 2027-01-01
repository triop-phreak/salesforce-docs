---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c94bf71afde24d4776ee189f14f6475fd6c31a218d5f15e95f70462a7eaec7f
title: App-Level Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1ad8fdd7dc6e7e2c0224ef6dcbfca69015196568102995cdede36bb3af371f6
description: CRM Analytics apps are like folders, allowing users to organize their own data projects—both private and shared—and control sharing of dataset, lenses, and dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# App-Level Sharing

CRM Analytics apps are like folders, allowing users to organize their own data projects—both private and shared—and control sharing of dataset, lenses, and dashboard.

All CRM Analytics users start off with Viewer access to the default Shared App that’s available out of the box; administrators can change this default setting to restrict or extend access. Each user also has access to a default app out of the box, called My Private App, intended for personal projects in progress. The contents of each user’s My Private App aren’t visible to administrators, but dashboards and lenses in My Private App can be shared.

All other apps created by individual users are private, by default; the app owner and administrators have Manager access and can extend access to other users, groups, or roles.

Here’s a summary of what users can do with Viewer, Editor, and Manager access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:57.14285714285714%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d60825e47">Action</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d60825e50">Viewer</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d60825e53">Editor</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d60825e56">Manager</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">
            <p>View dashboard, lenses, and dataset in the app.</p>
            <p style="margin-bottom:0;">If
              the underlying dataset is in a different app than a
              lens or dashboard, the user must have access to both
              apps to view the lens or dashboard.</p>
          </td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">X</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">See who has access to the app</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">X</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Explore datasets that the user has Viewer access to and
            save lenses to an app that the user has Editor or Manager
            access to</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">X</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Save contents of the app to another app that the user has
            Editor or Manager access to</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">X</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Save changes to existing dashboard, lenses, and dataset
            in the app (saving dashboard requires the appropriate
            permission set license and permission)</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Change the app's sharing settings</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">&nbsp;</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Rename the app</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">&nbsp;</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Update asset visibility in an app</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">X</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e47 ">Delete the app</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e50 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e53 ">&nbsp;</td>

          <td data-label="Manager" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d60825e56 ">X</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important When users are deactivated, they lose share and delete access to all apps they manage. To avoid "stranding" an app, be sure that manager access is assigned to at least one active user BEFORE deactivating the user who's the manager of the app.