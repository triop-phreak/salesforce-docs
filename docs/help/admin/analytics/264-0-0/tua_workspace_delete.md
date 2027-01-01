---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f69b374ff8e411606181d97eb52b99cb8254c3042f8a3ff49601286444854a
title: Edit or Delete a Workspace in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_workspace_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad77210a4ed2aaa14ffce1292fba73657c97e966787dd744008b0277a4868e83
description: Update a workspace name and description, or delete the workspace and its assets altogether. If the workspace reused an asset from somewhere else, deleting the workspace won't affect the original asset.
products:
  - Tableau Next
release: "264"
---
# Edit or Delete a Workspace in Tableau Next

Update a workspace name and description, or delete the workspace and its assets altogether. If the workspace reused an asset from somewhere else, deleting the workspace won't affect the original asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21953e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e56 ">To edit or delete a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

To change a workspace’s name and description, click **Edit** in the workspace dropdown.

To delete a workspace, click **Delete** in the workspace dropdown.

![Add dropdown menu with Edit and Delete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_workspace_edit_delete.png)

You can also delete individual assets in a workspace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note If you delete a workspace, the assets inside the workspace are also deleted. If a workspace asset is used in another workspace, the asset is deleted from both workspaces. If the workspace contains an asset that’s reused from another workspace, the original asset is unaffected.