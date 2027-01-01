---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bf2b31e0c67363453198b9436ef405cf4ed698fdc288e1335ca67e1686bbef8
title: Select Which Users Can Create and Share Email Template Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/template_select_users_folder_create_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.template_select_users_folder_create_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fdacb5c4c790e7d3d1d6a5de6b553e9d2de2b1e47cd6927e4d2f1439d1f5423
description: Admins and any users with the Modify All Data permission can create email template folders. To let other users create email template folders, give them the Create Folders for Lightning Email Templates permission.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Select Which Users Can Create and Share Email Template Folders

Admins and any users with the Modify All Data permission can create email template folders. To let other users create email template folders, give them the Create Folders for Lightning Email Templates permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123214e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123214e75 ">To create permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123214e75 ">“Manage Profiles and Permission Sets”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123214e75 ">To assign permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123214e75 ">“Assign Permission Sets”</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box. Then, select **Permission Sets**.
2. Click one of the standard permission sets, and click **System Permissions**.
3. Click **Edit**, select **Create Folders for Lightning Email Templates**, and click **Save**.

You can also assign this permission at the profile level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you disable **Folders and Enhanced Sharing for Lightning Email Templates**, you lose access to the email template folders you created and the email templates inside those folders. To regain access, enable **Folders and Enhanced Sharing for Lightning Email Templates**.

#### See Also

- [Enable Folders and Enhanced Sharing for Email Templates](https://help.salesforce.com/s/articleView?id=sales.email_templates_enable_enhanced_folders_sharing.htm&release=264.0.0&type=5 "To let users create folders, enable this setting.")
- [Considerations for Email Template Folders and Sharing](https://help.salesforce.com/s/articleView?id=sales.template_folder_create_share_considerations.htm&release=264.0.0&type=5 "As you manage and share email templates and their folders, keep these considerations in mind.")