---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed3f89cb79bda64b7979da89e0d2532b45ce8acad73fc18a256bc504ac44a97e
title: Create User Roles for Admin and Standard Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_create_user_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_create_user_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36cedb1f76a1081c0ebde9f7a857b93bc742ad5f93c484333199488273f0ac60
description: Create user roles for admin and standard users, and then associate users to their respective roles. Users associated with the roles can complete the recruitment process effectively.
products:
  - Health
release: "264"
---
# Create User Roles for Admin and Standard Users

Create user roles for admin and standard users, and then associate users to their respective roles. Users associated with the roles can complete the recruitment process effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250695e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250695e66 ">To create, edit, and delete roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250695e66 ">Manage Roles</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250695e66 ">To assign users to roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250695e66 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Roles.
2. Click **Setup Roles**.
3. Click **Add Role** under your company or org name.
4. Enter a label and name for the Admin role.
5. Search and select whom this role reports to.
6. Save your changes.
7. Back on the Roles page, select the role you just created.
8. Click **Assign Users to Role**.
9. Select **All Users** from the Search dropdown, and move all admin users to the Selected Users section.
10. Save your changes.
11. Repeat all these steps to create another role for standard users. Assign users to the role and save your changes.

#### See Also

- [_Salesforce Help_: Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US)
- [_Salesforce Help_: Assign Users to Roles](https://help.salesforce.com/s/articleView?id=platform.assigning_users_to_roles.htm&type=5&language=en_US)