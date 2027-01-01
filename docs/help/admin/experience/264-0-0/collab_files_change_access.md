---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05cae95c81d609d55d82c801dbdc6a39e94b62244a5b8d5ede1208f9317c888f
title: Change File Access in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_change_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_change_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 372d5daf6269cf7ef96bb03d3057d20bdfe52353f58673be12439eaf495dfee6
description: Decide who can view and modify the files that you own.
products:
  - Experiences
release: "264"
---
# Change File Access in Lightning Experience

Decide who can view and modify the files that you own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

From the Sharing dialog, you can change file permissions for people and groups to Viewer, Collaborator, or Set by Record for files shared with records.

- **Viewer** can view, download, and share files.
- **Collaborator** can view, download, share, change permission, edit the file, and upload new versions.
- **Set by Record** for a file attached to a record means that access to the file follows access to the record. People with read/write access to the record have Collaborator access to the file. People with read-only access to the record have Viewer access to the file.
    
    If you disable Standard sharing for Knowledge, and the access of the content on a Knowledge record is Set by Record, then the user must have the Modify All Data permission to get collaborator access. The user doesn’t inherit the collaborator access on the file attached to the Knowledge record based on the object-level access.
- **Set by Library** for a file in a library means that access to the file follows access to the library. This setting can’t be changed.

File owners and collaborators can change file permissions for people and groups from Viewer to Collaborator and conversely. They can also change file permissions for files shared with their company to Viewer, Collaborator, or No Access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- A file is shared with your company when it's posted:
    
    - To a feed that all users can see
    - To a profile
    - To a record
    - To a public group
    
    _All Chatter users in your company_ are given Viewer permission by default. If you change that permission from Viewer or Collaborator to No Access, the file is no longer shared with the company or with public groups.
- When you share a file with someone, they are given Collaborator access by default. When you share a file with a group, the group members are given Viewer access by default. You can change the default access when you share a file for the first time. File owners and collaborators can change access after a file has been shared.
- File link recipients can only view and download files. They can't be collaborators.
- Admins can also add the **Prevent others from sharing and unsharing** option to page layouts, letting users prevent further sharing of the file from the file detail page.

1. On the file preview page or from the file actions list, select **Share**.
2. Expand **Who Can Access**.
3. Change file permissions for people and groups using the menu, or click the **X** next to a person or record to stop sharing the file.