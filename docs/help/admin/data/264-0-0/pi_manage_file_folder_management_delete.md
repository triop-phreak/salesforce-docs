---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60cd015687e91fb0fc4b84f07f441163d5f68f130ed1ad0498e64aed040bb4c6
title: Delete a File or Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_file_folder_management_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa9fc73d8399b2254b913a2ba1ff823a61294a64156ebdeb1ce47eb74fccf3f
description: Remove a file or folder from your Apromore workspace to clear out data that you no longer need.
products:
  - Data 360
release: "264"
---
# Delete a File or Folder

Remove a file or folder from your Apromore workspace to clear out data that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4048e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">To delete an event log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">Delete logs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">To delete a process model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">Delete models</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">To delete a folder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4048e58 ">Delete logs and Delete models</td>

          </tr>
        </tbody>
      </table>

You must be an owner of every item that you select to delete. If any selected item isn't one that you own, the Delete option is unavailable and shows the message Ask file owner for permissions. You delete several items at once as long as you own all of them.

When you delete a process model that has several versions, Apromore deletes only the latest version.

1. In the Apromore Portal, select the file or folder that you want to delete.
2. Click **Delete**.
    
    When you delete an event log, Apromore checks whether you use the asset as a data source in any dashboard. If you link the asset to one or more dashboards, Apromore blocks the deletion and shows an error message listing the dependent dashboards. To delete a linked asset, remove it as a data source from all dependent dashboards, and then delete the asset again.