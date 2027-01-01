---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dea5933698ca5197a55b7b895375d77396890b6840d9ba79c3d202c2e350ff23
title: Limit Access with Folder Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_folder_set_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_folder_set_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d451a0ad1056543408ac52f6570ce4425c21553edd7ae08dda6309c83b9b57
description: To protect your content in folders, assign access to specific user groups with permissions. Before you apply folder permissions, make sure that you’ve created user groups and organized your content in folders.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Limit Access with Folder Permissions

To protect your content in folders, assign access to specific user groups with permissions. Before you apply folder permissions, make sure that you’ve created user groups and organized your content in folders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: accounts that have purchased custom user roles</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27599e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27599e54 ">To apply folder permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27599e54 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Don’t apply folder permissions to the Uncategorized folder. If a user doesn’t select a folder during asset creation, the asset is put in the Uncategorized folder. If users don’t have permission to access the Uncategorized folder, they no longer can access the asset.

Keep these considerations in mind when applying folder permissions.

- Admins can access all folders.
- Subfolders inherit permissions from the parent folder. For example, Folder 1 contains Folders A and B. Granting access to Folder 1 also grants access to Folders A and B. You can explicitly set permissions on subfolders if necessary.
- Permissions set on a subfolder override the inherited permissions from the parent folder. To give a subfolder its own permissions and the permissions of its parent folder, set both permissions on the subfolder.
- Folders remain public until you select groups with access.
- You can’t put prospects in folders, so you can’t use folder permissions with prospects.
- If you’re using the Salesforce connector, folder permissions on lists carry over to Salesforce if the lists are marked as CRM Visible. For example, a sales user doesn’t have access to Folder A, which contains Lists 1 and 2. When the user adds a prospect to a list from Salesforce, the user doesn’t see Lists 1 and 2.

1. Open the folders page.
    - In Account Engagement, select **Marketing** and then **Folders**.
    - In the Lightning app, select **Content** and then **Folders**.
2. Find the folder you want to limit access to.
3. Click the gear icon, and select **Permissions**.
4. Select which groups can access the folder’s contents.
5. Save when finished.

Folders with applied permissions have a lock icon next to the name.

#### See Also

- [Create a User Group for Round-Robin Assignments](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_create_group.htm&release=264.0.0&type=5 "Use groups for round-robin lead assignment. When you assign a prospect to a group, the prospect is assigned to a group member, equally distributing leads.")