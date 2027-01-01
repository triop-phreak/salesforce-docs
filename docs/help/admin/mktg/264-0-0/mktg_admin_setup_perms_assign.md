---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7cc0947086d1803c961453ebaa38b9d9c8f5815c75666d959bda786dd2c6000
title: Assign Permission Sets for Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_perms_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ea7a3ecc4643f1983ae5c7f7f244a8ea1cd4df4ca986f73ce81c0845349a01f
description: After you set up data streams, create users and assign permissions. To make sure that users have access to the right objects and features, use the Marketing Cloud Admin or Marketing Cloud Manager permission sets. You can assign permission sets to individual users or assign them in bulk.
products:
  - Marketing
release: "264"
---
# Assign Permission Sets for Marketing Cloud Next

After you set up data streams, create users and assign permissions. To make sure that users have access to the right objects and features, use the Marketing Cloud Admin or Marketing Cloud Manager permission sets. You can assign permission sets to individual users or assign them in bulk.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d98651e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98651e52 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98651e52 ">
              <p>Assign Permission Sets system permission</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Assign Permissions to a Single User

You can add or remove permission set assignments from an individual user profile.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
    - To assign a permission set, select it under Available Permission Sets, and then click **Add**.
    - To remove a permission set assignment, select it under Enabled Permission Sets, and then click **Remove**.
4. Save the permission set assignment.

## Assign Permissions in Bulk

Assign the same permission sets to multiple users from the Permission Sets page in Setup.

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select a permission set, and then click Manage Assignments.
3. Click **Add Assignments**.
4. Select users to assign the permission set to, and then click **Assign**.