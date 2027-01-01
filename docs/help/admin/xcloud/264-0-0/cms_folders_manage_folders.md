---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d37e21060122b3f9e0f9c987aa2d59601b7e2e938816638f7c79277571aeb574
title: Manage Folders and Move Content in a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_folders_manage_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_folders_manage_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4134a58183df054f9927c5bf00c649e43fed833929b1e2c45a883cb310b57d2d
description: Move content between folders, rename folders, and delete folders from your CMS workspace.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Manage Folders and Move Content in a CMS Workspace

Move content between folders, rename folders, and delete folders from your CMS workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10980e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10980e69 ">To create and manage folders in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10980e69 ">A CMS workspace contributor role of content admin</td>

          </tr>
        </tbody>
      </table>

You can move content between any folders in a CMS workspace, or move content to a new folder in the workspace. You can’t move folders from one parent folder to another.

In an enhanced CMS workspace, you can delete a folder even when it contains content. When you delete the folder, all content within it also gets deleted. In a CMS workspace, you can’t delete a folder when it contains content. To do so, empty the folder by moving the content to a different location in the workspace.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. Open a CMS workspace for edit.
3. To move content from the workspace into a folder, from a folder into the workspace, or from one folder to another, follow these steps.
    1. Select the content.
    2. To move one content item or multiple content items at once, click **Move Content**.
    3. To move only one content item, select **Move** from the row level actions.
4. To rename or delete a folder, follow these steps.
    1. Select the folder.
    2. From the row-level actions, click the down arrow, and then select **Edit** or **Delete**.