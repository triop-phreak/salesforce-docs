---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff2c69ddaeb5460e7d65be798db3e32868e09432c272604cc79270d69984aae8
title: Create and Edit Document Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_document_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_document_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a35b2820a359c01d0c52b6e10d71bfa6393172999484210e4cedc906d4274441
description: Create document folders and set their visibility so that users have the correct access level.
products:
  - Experiences
release: "264"
---
# Create and Edit Document Folders

Create document folders and set their visibility so that users have the correct access level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28658e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28658e63 ">To create, edit, or delete public document folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28658e63 ">Manage Public Documents</td>

          </tr>
        </tbody>
      </table>

This topic describes how to create document folders and set their visibility in Salesforce Classic. For information on creating library folders in Lightning Experience, see [Create Folders in Libraries in Lightning Experience](https://help.salesforce.com/s/articleView?id=experience.collab_files_library_folders.htm&type=5&language=en_US).

1. Click **Create New Folder** from the Documents tab.
2. Enter a Folder Label. The label is used to refer to the folder on user interface pages.
3. Choose a Public Folder Access option. Select Read/Write if you want users to be able to change the folder contents. A Read Only folder can be visible to users but they can't change its contents.
4. Choose a folder visibility option:
    - This folder is accessible by all users gives folder access to all users in your organization.
    - This folder is hidden from all users makes the folder private.
    - This folder is accessible only by the following users allows you to grant access to a desired set of users. The sets of users vary by edition and whether your organization has territory management. Choose a set of users from the Search dropdown list. Then select the desired value from the Available for Sharing list and click **Add** to move the value to the Shared To list.
        
        When you share a folder with a group, managers of the group members have no access to the folder unless those managers are also members of the group.
5. Click **Save**.

You can add new documents to the folder or move documents to existing folders by editing the document’s properties.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Document folders can only contain documents. To store an attachment in a document folder, save the attachment to your computer and upload it to the document library.