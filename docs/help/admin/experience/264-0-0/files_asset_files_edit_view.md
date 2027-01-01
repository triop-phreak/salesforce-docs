---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33297786b38f5cb3b516f9704aea83998b2dc897623ab50ffc524a15fac50f2
title: View and Edit Asset Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/files_asset_files_edit_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.files_asset_files_edit_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58b19d77b88f6ede06ab10104c79e857e580350ae091bdffc3bb6359d2a0e450
description: You can view asset files in the Asset Files library in Files home, and view and edit asset files in Setup.
products:
  - Experiences
release: "264"
---
# View and Edit Asset Files

You can view asset files in the Asset Files library in Files home, and view and edit asset files in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Essentials</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7429e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7429e83 ">To edit or delete asset files or to add asset files to the Asset Library by default in
              Experience Builder or Salesforce CMS:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7429e83 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce admins and community managers have access to the Asset Library by default. Admins can edit and delete asset files they don’t own. Standard users who are members of the Asset Library can edit and delete only the asset files they own.

- To view asset files in Files home, select Libraries and then select Asset Library.
- To view and edit asset files in Setup, enter Asset Files in the Quick Find box, then select **Asset Files**. Click the name of a resource to view its details. Details include who last modified the file, visibility to unauthenticated users, and a link to the file detail page.

From the asset file detail page, you can:

- Edit the asset file.
- Delete the asset file.
- Click **Clone** to create a copy of the asset file, and give it a new name.
- Click **Where is this used?** to view a list of all references to the asset file in your organization.

From the Asset File Edit page, you can:

- Edit the file name.
- Edit the unique API name, also known as the developer name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note If you edit the API name, be sure to follow the DeveloperName requirements described in the [ContentAsset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentasset.htm) object reference.
- Update the checkbox that allows unauthenticated guest users to see the asset file.
- Update the Master Language associated with the file.

#### See Also

- [Create a New Asset File](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files_create.htm&release=264.0.0&type=5 "Create an asset file from the Asset Library in Files home.")