---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ace460c56f9893a8b33dbec56e02b612d729f1ec33ebb0e384415cd0f9bb6bce
title: Create and Edit Library Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_workspace_perm_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_workspace_perm_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783b8cc9cd038b6ed835c67406f3fd1adf14102c50327b33f044e450706d4fd4
description: Library permissions provide the different levels of library access that are required for most organizations. Here’s how to add new permissions and edit existing ones.
products:
  - Experiences
release: "264"
---
# Create and Edit Library Permissions

Library permissions provide the different levels of library access that are required for most organizations. Here’s how to add new permissions and edit existing ones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56087e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e80 ">To create or edit library permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e80 ">
              <p>Manage Salesforce CRM Content</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Content Permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

To create or edit library permissions in Salesforce CRM Content, from Setup, enter Content Permissions in the Quick Find box, and select **Content Permissions**. Choose **Add Library Permissions** or **Edit** next to the permission.

If your Salesforce CRM Content organization was created after the Spring '09 release, your organization already has Viewer, Author, and Library Administrator library permissions. If not, consider creating them. For the Viewer library permission, select the View Comments and Add Comments library privileges. For the Author library permission, select the Add Content, Add Content on Behalf of Others, Archive Content, Add Comment, and Tag Content library privileges. For the Library Administrator permission, select the Manage Library privilege.

1. Assign a name to the library permission.
2. Optionally, enter a description of the library permission. If your organization has several library permissions, consider describing each by its function or with a summary of its privileges.
3. In the Permissions section, select the checkboxes that correspond to the privileges you want to grant to users with this library permission, and click **Save**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56087e189">Library Privilege</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56087e192">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Manage Library</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">
                  <p>Perform any action in the library. This privilege is required to edit a library’s
                    name and description, add or remove library members, or delete a library. Manage Library
                    is a super permission which provides all the following permission options listed except
                    <samp class="parmname">Deliver Content</samp>.
                  </p>
                  <p style="margin-bottom:0;">Creating a library requires the Manage
                    Salesforce CRM Content app permission or Create Libraries system permission.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Add Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Publish new content to the library, upload new content versions, or restore archived
                  (deleted) content. Content authors can also change any tags associated with their content
                  and archive or delete their own content.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Add Content on Behalf of Others</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Choose an author when publishing content in the library.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Archive Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Archive and restore any content in the library.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Delete Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Delete any content in the library. Authors can undelete their own content from the
                  Recycle Bin.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Feature Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Identify any content in the library as <em>featured</em>.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">View Comments</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Read comments posted to any content in the library.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Add Comments</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Post comments to any content in the library and view all comments in the library.
                  Users can edit or delete their own comments.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Modify Comments</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Edit or delete comments made to any content in the library. </td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Tag Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Add tags when publishing content or editing content details in the library. </td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Deliver Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Create a <a href="https://help.salesforce.com/s/articleView?id=experience.content_delivery_about.htm&amp;release=264.0.0&amp;type=5" title="A content delivery allows you to convert documents such as Microsoft® PowerPoint and Word files into an optimized web-based version for easy online viewing. After you create your delivery, you can send its encrypted URL to any recipient, such as leads, customers, partners, and colleagues, and then track how often people view or download the content. Content deliveries are available in Salesforce Classic only. However, Lightning Email generates delivery-based links as email attachments for Lightning Experience users who have access to the Content Deliveries feature.">content
                    delivery</a> using any files in the library. </td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Attach or Share Content</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Make content from this library accessible in Chatter. Within Chatter, select a file
                  from the library and attach it to a post or share it.</td>

              </tr>
              <tr class="">
                <td data-label="Library Privilege" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e189 ">
                  <samp class="parmname">Organize File and Content Folder</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56087e192 ">Create, rename, and delete folders in libraries in Lightning Experience.</td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.

#### See Also

- [Create Libraries](https://help.salesforce.com/s/articleView?id=experience.content_workspace_create.htm&release=264.0.0&type=5 "Store, share, and manage your files in content libraries so you can decide who has access to files in each library and what permissions they have. Each org can have up to 2,000 libraries.")
- [Manage Library Permissions](https://help.salesforce.com/s/articleView?id=experience.content_workspace_perm.htm&release=264.0.0&type=5 "A library permission is a group of privileges assigned to each Salesforce CRM Content library member. It determines the tasks that a member can perform in a particular library. The same user can have a different library permission in each library.")
- [Create Folders in Libraries in Lightning Experience](https://help.salesforce.com/s/articleView?id=experience.collab_files_library_folders.htm&release=264.0.0&type=5 "Organize library files into folders to find what you need quickly.")