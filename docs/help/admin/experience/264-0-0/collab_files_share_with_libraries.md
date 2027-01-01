---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b05f4b85f97f999e1a3de63ff3b30af21006e0fa394efd6a4daa54f30d9d8f8
title: Share Files with Libraries in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_share_with_libraries.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_share_with_libraries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98133b74bd25f08b3bb69a935fdf7011ac39e92258592978ed1d94ce09ef472c
description: Share files with libraries to take advantage of the permission-setting capabilities of content libraries while still using the features of Salesforce Files.
products:
  - Experiences
release: "264"
---
# Share Files with Libraries in Salesforce Classic

Share files with libraries to take advantage of the permission-setting capabilities of content libraries while still using the features of Salesforce Files.

If your admin has enabled file sharing for your org, you can share any file with a library. The **Libraries** tab in Salesforce Classic lists your company’s libraries along with the permissions assigned to each. The **Share with library** option in Chatter lets you share Chatter files with a library, applying the permissions that are set for the library.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Sharing files with libraries requires that:

- Your user detail page has the **Salesforce CRM Content User** setting enabled. Your administrator can enable this setting.
- Your organization has the **Files user interface allows sharing files with libraries** setting enabled. Your administrator can enable this setting on the Salesforce CRM Content page in Setup.

1. On the **Files** tab, click ![Action Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_actions_arrow.png) next to the file that you want to share with a library.
2. Select **Share with library**. Or, for external file references (only applicable for Files Connect users), select **Share a reference**, and choose **Library** in the **Sharing Settings** dialog box.
3. Do one of the following, depending on what happens next:
    
    - If the **Publish Content to Multiple Libraries** dialog box appears, it means that another library already manages the file. Select one or more other libraries, and click **Publish**.
    - If the **Share files with a library** confirmation message appears, it means that the file has been shared with people who have Collaborator access. If you proceed, Collaborators have only Viewer access. (A library administrator can give them editing access later.) To continue, click **Share**, or click **Cancel** if you’ve changed your mind.
    - If the **Publish Content** dialog box appears, enter a title for the file. Select the library you want to share it with, and enter any tags as metadata. Select a record type, enter any optional information, and click **Publish**.
        
        The file is now listed on the **Libraries** tab and in **Files in My Libraries** on the **Files** tab.

#### See Also

- [Create Folders in Libraries in Lightning Experience](https://help.salesforce.com/s/articleView?id=experience.collab_files_library_folders.htm&release=264.0.0&type=5 "Organize library files into folders to find what you need quickly.")