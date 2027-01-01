---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d24280bdb872a2a74c5852bc5b1820cf9960f7b6acd8fda1f0eff7ff852e8823
title: Delete, Archive, and Restore Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832a23a409d06244b783993940bd1fd0dafc1d7451f95341b2f4668b55463db7
description: "There are two methods for removing content from libraries: archiving and deleting."
products:
  - Experiences
release: "264"
---
# Delete, Archive, and Restore Content

There are two methods for removing content from libraries: archiving and deleting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6667e78">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 ">To archive and restore any content in the library:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 "><samp class="parmname">Archive Content</samp> checked in your library permission
            definition</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 ">To archive and restore content that you published:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 "><samp class="parmname">Add Content</samp> checked in your library permission
            definition</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 ">To delete content:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6667e78 "><samp class="parmname">Delete Content</samp> checked in your library permission
            definition</td>

        </tr>
      </tbody>
    </table>

Archiving lets you continue to store files in Salesforce without them being in a library or exposed in search results. Deleting files moves them to the **Recycle Bin**, where files remain for 15 days before being permanently, automatically deleted. Within 15 days of deleting a file, you can restore it from the **Recycle Bin**. You can also restore archived files.

Before you delete or archive content, it's important to know what's similar and different about these two methods:

  
| Effects of Archiving or Deleting Content | Archived Content | Deleted Content |
| --- | --- | --- |
| Counts towards file storage limits (storage size as well as number of documents) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |   |
| Removed from libraries | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| New versions can no longer be uploaded | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Content can’t be downloaded (unless deleted content is restored within 15 days) |   | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Content no longer appears in search results | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Content can be restored | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Automatically removed from subscription lists (without notifying subscribers) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Permanently deleted by emptying Recycle Bin |   | ![Checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |

To archive or delete content files:

1. On the **Libraries**, **Content**, or **Subscriptions** tab, click the name of the file you want to remove.
2. On the **Content Details** page, click **Edit** | **Archive Content** or **Edit** | **Delete Content**.

To delete files in content packs:

- By default, you must first delete the content pack, and then delete the file.
- If your admin has enabled the Salesforce CRM Content setting that allows files to be deleted from content packs, you can delete a file without having to first remove it from a content pack. This removes all versions of that file from all content packs, including content packs you don’t have access to, like those in Private Libraries.

To restore archived content files:

1. Do one of the following to open the **Content Details** page for an archived file:
    - Follow a bookmark to the archived content.
    - On the **Libraries** tab, click a library name to open the **Library Details**page. Click the **View Archived Content** link to see a list of archived content on the **Content** tab. Click the name of the content file you want to restore.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
        
        Note The **View Archived Content** link only displays if you have the Archive Content, Add Content, or Manage Libraries privileges in your library permission. If you have the Archive Content or Manage Libraries privileges, you will see a list of all archived content in the library, regardless of author. If you do not have those privileges but have the Add Content privilege, you will only see archived content that you authored and archived.
2. On the **Content Details** page, click **Edit** | **Restore Content**.

To restore deleted content:

1. On either the **Libraries** or **Subscriptions** tab, or on the **Content Details** page, go to the **Recycle Bin**.
2. Select the checkbox for the content file you want to restore, and click **Undelete**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- Authors can always archive and restore their own content. Authors do not require the Archive Content library permission option.
- If a file is in Salesforce CRM Content and also posted in Chatter, archiving it doesn't remove the Chatter post.
- Deleting a Chatter file from the content details page deletes the file from Salesforce CRM Content and from Chatter.

#### See Also

- [Delete a File](https://help.salesforce.com/s/articleView?id=experience.collab_files_deleting.htm&release=264.0.0&type=5 "When you delete a file from Salesforce Files, it’s also removed from all locations where it was shared.")