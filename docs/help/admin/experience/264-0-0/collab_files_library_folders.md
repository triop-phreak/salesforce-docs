---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7418d5d680a001461c61f760d37849c414234bfb93a44c0c55e471ab1fc087c5
title: Create Folders in Libraries in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_library_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_library_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd4b697ddd416efa6bd1100ce1777b1c9854850800c63d928b3be75fd64f87bb
description: Organize library files into folders to find what you need quickly.
products:
  - Experiences
release: "264"
---
# Create Folders in Libraries in Lightning Experience

Organize library files into folders to find what you need quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43041e82">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43041e82 ">To add folders to a library:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43041e82 ">
            <p>Manage Salesforce CRM Content </p>
            <p>OR</p>
            <p><samp class="parmname">Manage Library</samp>
              checked in your library permission definition</p>
            <p>OR</p>
            <p style="margin-bottom:0;"><samp class="parmname">Organize File
                and Content Folder</samp> checked in your library permission
              definition</p>
          </td>

        </tr>
      </tbody>
    </table>

Library managers can create, rename, and delete folders in libraries in Lightning Experience. Folders are visible to all users who have access to the library. The **New Folder** button adds a folder to the library or creates a subfolder within a folder. You can create multiple levels of subfolders. The row-level **Move** action lets you move a file among folders and subfolders within a library.

![Screenshot of Files home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/files_home_folders.png)

Create folders in Lightning Experience to organize files that are already in libraries. Upload files to a library by selecting the library and then clicking Add Files. Library folders can also be created, renamed, and deleted using SOAP API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note When viewing your libraries in Salesforce Classic or in the Salesforce mobile app for iOS, you can see the folder structure created in Lightning Experience. In the Salesforce mobile app for iOS, only one level of folders is viewable. Libraries aren’t available in the Salesforce mobile app for Android.

## Get Started with Library Folders

- Folders are enabled by default in any new libraries that you create. Folders are not enabled by default in existing libraries. To enable folders in a library, click the **New Folder** button. Depending on the size of the library, enabling folders can take a few minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note To enable folders in a library, you need the “Manage Salesforce CRM Content” permission. Verify that you’re both a member of the library and have Library Administrator permission. You can also use SOAP API to enable folders in libraries.
- In libraries with more than 5,000 files, you can’t enable folders.

Anyone with the “Organize File and Content Folder” permission can create, rename, and delete folders. You can view all folders in a library that you have access to, and move files and folders within a library.

You may be able to sort content of some libraries or folders, but not others, in ascending or descending alphabetical order. Sometimes when you sort folders by the **NAME** or **LAST ACTIVITY** columns, the Asset folder remains at the top of the list. In some cases column headers do not sort the column content. It's not possible to sort contents in every library or folder by clicking either the **TITLE** or **LAST MODIFIED DATE** columns.

  
|   | Lightning Experience | Salesforce Classic |
| --- | --- | --- |
| Create, rename, and delete library folders | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |   |
| Move files in a library into folders | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |   |
| View folders | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| View libraries | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Add files to a library | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Create, edit, and delete libraries | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |
| Manage library membership | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) | ![check icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/checkmark_16x16.png) |

## Sort Library Folders

When you sort Folders by the **NAME** or **LAST ACTIVITY** columns, the Asset folder remains at the top of the list.

Although users can click them, the list can remain unchanged per design.