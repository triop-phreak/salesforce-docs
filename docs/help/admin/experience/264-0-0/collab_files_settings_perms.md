---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16bee44ad93b374342118825fd479c1869ed11665a74dc92765fe13d53f91254
title: Who Can See My File?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_files_settings_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_files_settings_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d981ee2cbb6881acb403376d5752af57d589dd91044ee2f8bc98751ae485846d
description: Your files in Salesforce can be private to you, privately shared, or visible to your entire company. Learn how to identify a file’s sharing settings and how to change them.
products:
  - Experiences
release: "264"
---
# Who Can See My File?

Your files in Salesforce can be private to you, privately shared, or visible to your entire company. Learn how to identify a file’s sharing settings and how to change them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

This table describes file sharing settings that depend on how the file is shared. The sharing setting and icon appear on a file's detail page and on the Shared With list on a file detail page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30.519480519480517%">
          <col style="width:34.740259740259745%">
          <col style="width:34.740259740259745%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39675e89">Sharing Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39675e92">Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39675e95">When Does a File Have This Setting?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sharing Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e89 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_lock.png" alt="Private"></span>
              Private
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e92 ">The file is private. It hasn't been shared with anyone else besides the owner.
              The file owner and users with Modify All Data permission can find and view
              this file. However, if the file is in a private library, only the file owner has
              access to it.</td>

            <td data-label="When Does a File Have This Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e95 ">
              <p>A file is private when you:</p>
              <ul>
                <li>Upload it in Files home</li>
                <li>Publish it to your private library</li>
                <li>Stop sharing it with everyone (Make Private)</li>
                <li>Delete posts that include the file and the file isn't shared anywhere
                  else</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sharing Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e89 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_privately_shared.png" alt="Privately Shared"></span> Privately Shared
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e92 ">
              <p>The file has been shared only with specific people, groups, or via link. It's
                not available to all users in your company. Only the file owner, users with
                Modify All Data or View all Data permission, and specific file viewers can
                find and view this file.</p>
              <p style="margin-bottom:0;">External users see files posted to records they have
                access to, unless the record post was marked <strong class="uicontrol">Internal
                  Only</strong>.</p>
            </td>

            <td data-label="When Does a File Have This Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e95 ">
              <p>A file is privately shared when it's: </p>
              <ul>
                <li>Shared only with specific people or a private group</li>
                <li>Posted to a private group</li>
                <li>Shared via link</li>
                <li>Posted to a feed on a record</li>
                <li>Published to a shared library</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sharing Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e89 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_company_wide.png" alt="Company-wide"></span> Your Company
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e92 ">All users in your company can find and view this file.</td>

            <td data-label="When Does a File Have This Setting?" class="slds-cell-wrap" style="vertical-align:top;" headers="d39675e95 ">
              <p>A file is shared with your company when it's posted:</p>
              <ul>
                <li>To a feed that all users can see</li>

                <li>To a profile</li>

                <li>To a record</li>

                <li>To a public group</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

This table describes which actions you can perform on a file depending on your file permissions.

   
| Action | File Owner | File Collaborator | File Viewer |
| --- | --- | --- | --- |
| View or Preview | Yes | Yes | Yes |
| Download | Yes | Yes | Yes |
| Share | Yes | Yes | Yes |
| Attach a File to a Post | Yes | Yes | Yes |
| Upload New Version | Yes | Yes |   |
| Edit Details | Yes | Yes |   |
| Change Permission | Yes | Yes |   |
| Make a File Private | Yes |   |   |
| Restrict Access | Yes |   |   |
| Delete | Yes |   |   |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note

- **No Access** means that only the people in your company with whom this file is shared can find or view the file. If the file is shared with a private group, only members of the group can find or view the file.
- Users with Modify All Data permission have built-in access to files that they don’t own. They can view, preview, download, share, attach, make private, restrict access to, edit, upload new versions of, and delete files that they don't own. However, if the file is in a private library, then only the file owner has access to it.
- Users with View All Data permission can view and preview files that they don't own. However, if the file is in a private library, then only the file owner has access to it.
- Groups (including group members) and records have viewer permission for files posted to their feeds.
- Permissions for files shared with libraries depend on the library.

#### See Also

- [Make a File Private](https://help.salesforce.com/s/articleView?id=experience.collab_files_make_private.htm&release=264.0.0&type=5 "You can restrict access to shared files that you own by making them private.")
- [View Where a File Is Shared](https://help.salesforce.com/s/articleView?id=experience.collab_files_shared_with.htm&release=264.0.0&type=5 "Find out who can see a file and their level of access. From the File Detail page, you can access a full list of every person or object the file is shared with.")
- [Prevent Others from Sharing and Unsharing a File](https://help.salesforce.com/s/articleView?id=experience.collab_files_freeze_sharing.htm&release=264.0.0&type=5 "You can prevent others from sharing and unsharing a file that you own. Preventing others from sharing or unsharing doesn’t affect existing shares.")