---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6829d1e08c0d347b1407e6aff084f515577c9fc4b5a8fc7a14ef6a15636f0295
title: Manage Access Rights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_file_folder_management_manage_access_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_manage_access_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e48b1d7acb0450c9b159279b3b21d187d1886a731c2681ace8e8632026ce2c
description: From a single console in Apromore, review and change the access rights that every user and group holds across all files and folders. Use this view when you administer access beyond the files and folders that you own.
products:
  - Data 360
release: "264"
---
# Manage Access Rights

From a single console in Apromore, review and change the access rights that every user and group holds across all files and folders. Use this view when you administer access beyond the files and folders that you own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3310e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3310e58 ">To manage access rights to all files and folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3310e58 ">Manage access rights</td>

          </tr>
        </tbody>
      </table>

To manage access rights to the files and folders that you own, see [Share a File or Folder](https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_share.htm&release=264.0.0&type=5 "Grant access rights to groups so that their members view and edit your files and folders in Apromore. You can share files and folders to individual users, multiple users, single group, or multiple groups."). For how access rights and ownership work, see [Sharing and Access Rights](https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_access_rights.htm&release=264.0.0&type=5 "An access control list (ACL) governs every event log, process model, and folder in Apromore. Before you share your data, learn how access rights, ownership inheritance, and group-based sharing determine who views and edits each item.").

The Manage access rights window has two tabs. The Files tab lists all files and folders so that you grant and revoke access by item. The Users tab lists all users and groups so that you review and change access by user.

![The Access rights management window on the Files tab, showing a tree of files and folders on the left and, for the selected file, the users with access, their permissions, and the Share box on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/file_folder_manage_access_rights.png)

1. In Apromore Portal, click **Settings**, and then click **Manage access rights**.
2. To manage access by file or folder, on the **Files** tab, select a file or folder.
    1. To grant access, use the **Select a user or group** search box to find a user or group, and then click **Share**.
        
        The user or group appears in the Name section.
    2. From the **Permission** dropdown list, select the access right, and then click **Apply**.
    3. To revoke access, select the user or group, click the revoke button, and then click **Apply**.
3. To manage access by user, on the **Users** tab, select a user or group.
    
    The files and folders that the user accesses appear, with the creation date and the access right held.
    
    ![The Access rights management window on the Users tab, showing a list of users on the left and, for the selected user, the files and folders that the user accesses on the right. The Permission dropdown list is open.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/file_folder_manage_access_rights_users.png)
    
    1. To change an access right, from the **Permission** dropdown list, select the access right, and then click **Apply**.
    2. To revoke access, click the **Delete** button, and then click **Apply**.

Every file and folder has at least one owner at all times. When you try to remove the only owner, an error appears.