---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f08ea3446a01fdaf9bb9096e317d76c565d49e22fafb6c4cf69c390fdf0e6c2
title: Share a File or Folder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_file_folder_management_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f517ae41bc2f240b9199eb9b5ae69e82acab7bc535888ceee18da57650d190d8
description: Grant access rights to groups so that their members view and edit your files and folders in Apromore. You can share files and folders to individual users, multiple users, single group, or multiple groups.
products:
  - Data 360
release: "264"
---
# Share a File or Folder

Grant access rights to groups so that their members view and edit your files and folders in Apromore. You can share files and folders to individual users, multiple users, single group, or multiple groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2142e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2142e58 ">To manage access rights to a file or folder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2142e58 ">Manage access rights</td>

          </tr>
        </tbody>
      </table>

You manage access rights to the files and folders that you own. To share other files and folders, you need the Manage access rights permission.

You grant one of four access rights to each user or group: Owner, Editor, Viewer (full), or Viewer (restricted). For what each access right includes and how ownership works, see [Sharing and Access Rights](https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_access_rights.htm&release=264.0.0&type=5 "An access control list (ACL) governs every event log, process model, and folder in Apromore. Before you share your data, learn how access rights, ownership inheritance, and group-based sharing determine who views and edits each item.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Every file and folder has at least one owner at all times. When you remove or downgrade the last owner, an error appears and the change isn't applied.

1. In Apromore Portal, select the file or folder, and then click the **Share** icon.
    
    Alternatively, right-click the item and select **Share**.
2. In the Share model window, use the **Select a user or group** search box to find a user or group.
    
    ![The File/folder sharing window, showing the users or groups with access and a Permission column. The Permission dropdown list is open and shows Viewer (restricted), Viewer (full), Editor, and Owner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/file_folder_sharing.png)
3. Click **Share**.
    
    The user or group appears in the Name section.
4. From the **Permission** dropdown list, select the access right.
    1. For an event log shared as a restricted viewer, select **Viewer (restricted)**, and then select the artifacts to share.
        
        To share all artifacts, select **Viewer (full)**.
5. Click **Apply**.

To revoke access, in the File Sharing window, click the revoke button next to the user or group, and then click **Apply**.