---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1caf9393ae2340dd14d062494ee5edcea4c6df0ec8ade98e32217c27e1cf60bd
title: Delete Report or Dashboard Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_deleting_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_deleting_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdcd6a94cc63160b5e1af26e67a5d2f4d59b308f19a7d199f98a103e926525d7
description: Some rules apply to deletion of report and dashboard folders.
products:
  - Cross Cloud
release: "264"
---
# Delete Report or Dashboard Folders

Some rules apply to deletion of report and dashboard folders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19554e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19554e81 ">To delete report folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19554e81 ">Manage access for the specific folder</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19554e81 ">To delete dashboard folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19554e81 ">Manage access for the specific folder</td>

          </tr>
        </tbody>
      </table>

- You can delete an empty leaf folder or empty folder tree in Lightning Experience. An empty leaf folder is a folder that doesn’t contain any reports or dashboards and doesn’t have any subfolders. An empty folder tree is one with no reports or dashboards in the root folder or in any of the subfolders.
- If you want to delete a non-empty folder, either move the reports or dashboards in the folder to another folder, or delete the reports or dashboards. Then permanently delete the reports and dashboards from the Recycle Bin.
- You can’t delete empty folders from managed packages. To delete the folder, uninstall the managed package or contact the package provider for help.

1. On the Analytics tab or the Reports or Dashboards tab, find the report or dashboard you want to delete and select the **Delete** row level action.
2. Click **Delete** to confirm.

The folder is deleted.