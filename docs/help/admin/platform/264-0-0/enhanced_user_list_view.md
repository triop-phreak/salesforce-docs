---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 986a3c8a54659007c9cf2a8fef447b62fb768dd6eacae39b4c546c7c8b4df664
title: Manage Users in the Enhanced User List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/enhanced_user_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.enhanced_user_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da71b0e756b5bd51c12c2a3f61a279e7c1b59d4b76da057c2cca85c6f4f2619e
description: Build dynamic, customized lists that show records tailored to specific criteria in Enhanced User List View. You can also use Enhanced User List View to edit multiple records inline.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Users in the Enhanced User List View

Build dynamic, customized lists that show records tailored to specific criteria in Enhanced User List View. You can also use Enhanced User List View to edit multiple records inline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71198e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71198e63 ">View the Public Group Access Summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71198e63 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users and select **User Management Settings**.
2. Turn on **Enhanced User List View**.
3. Select **Users**.
4. To create a new list view, under List View Controls, select **New**.
5. To edit a record inline, from the list, hover over the cell to edit, and then click the **pencil** icon.
6. Make your changes in the editable cell or cells.
7. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If other people make inline edits to the same fields on a record simultaneously, only the most recent edit is saved.

When working with an Enhanced User List View, keep these considerations in mind.

- If you want to edit fields inline, make sure they are present in the page layout.
- These fields aren’t supported in the user list views.
    - Admin Access Exp. Date
    - Admin Trusted Mobile Number
    - Built-In Authenticator
    - End of Day
    - Is Frozen
    - Login Access Exp. Date
    - Marketing User
    - Offline User
    - Salesforce Authenticator
    - Salesforce CRM Content User
    - Start of Day
    - Storage Used (KB)
    - Temporary Code
    - Time-Based One-Time Password App
    - U2F Security Key
    - WebAuthn Security Key
- If you want to edit fields inline, make sure they’re present in the user profile page layout. In the User Profile Layout, add the required fields, and refresh the list view.
- You can filter by the User Verified Email and User Verified Mobile Number fields when using the Enhanced User List View.
- You can't add Delegated Approver or access any list views that contain this field in Lightning Experience. To access a list view that contains this field in Lightning Experience, first turn off Enhanced User List View and switch to Salesforce Classic to remove Delegated Approver.