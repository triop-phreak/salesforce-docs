---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cb7ed73e4c8594d1e1fad7a9fc0c47904b5fea783b3becef65620d37048d906
title: Assign Roles to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_accounts_assign_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_accounts_assign_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1bb73dd5d2a0c9fa54626440f33117bdc6f99dd7057d732f9f9c489d9b982e2
description: Give users the permissions they need by assigning them one or more roles in Apromore. Users receive the combined permissions of every role they're assigned, and each assignment consumes a permission set license.
products:
  - Data 360
release: "264"
---
# Assign Roles to Users

Give users the permissions they need by assigning them one or more roles in Apromore. Users receive the combined permissions of every role they're assigned, and each assignment consumes a permission set license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29304e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29304e58 ">To assign or remove roles for users in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29304e58 ">Salesforce Admin Role permission and <span>Apromore</span> Manage Users </td>

          </tr>
        </tbody>
      </table>

A user can have up to 1,000 roles. If an assignment exceeds this limit, Apromore shows the error **This user has reached the maximum limit of 1,000 assigned roles.** Deactivated users don't appear in the assign-to-role list, so you can't assign a role to a deactivated user.

All of a user's assigned roles appear in the user profile flyout in the top bar.

![The Assign to roles window, showing a search field, a sort option, and a list of six roles that are all selected. The Cancel and Apply buttons are at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/user_manager_assign_roles.png)

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. To assign a single role to multiple users, complete these steps.
    
    1. On the User Manager page, click **Users**.
    2. Select a user or multiple users from the list, and click the **Assign to roles** icon.
    3. Select one or more roles, and click **Apply**.
    
    Similarly, you can assign multiple users to a single group
3. To remove a role from a user, select the user, click the **Assign to roles** icon. Deselect the roles, and click **Apply**.
    
    When you remove a role from a user who has more than one role, Apromore shows a confirmation that lists the roles the user keeps.