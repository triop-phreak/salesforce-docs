---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1390677170bb107ce1dbd1fa9ba67dc6f26e77c820d5dfd1c6be5a032f564f7
title: Assign a Permission Set License to a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_permissionset_licenses_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d29711bd89be4a5064f48d8c601d71826670ec1d3ea9e99e6418f94c6b5f0c5f
description: You might need to assign a permission set license to a user before you can assign certain permissions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign a Permission Set License to a User

You might need to assign a permission set license to a user before you can assign certain permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37443e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37443e75 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37443e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Before beginning, check if the permission set license is already associated with a permission set. If so, save yourself time and simply assign the user to that permission set. Follow the instructions for the specific permission set license you have.

1. To assign a permission set license to one user:
    1. From Setup, enter Users in the Quick Find box, then select **Users**.
    2. Click the name of the user to whom you want to assign the permission set license.
    3. In the Permission Set License Assignments related list, click **Edit Assignments**.
    4. Select the permission set license to assign.
2. To assign a permission set license to multiple users:
    1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Scroll down to the Permission Set Licenses section.
    2. Click the name of the permission set license that you want to assign users to.
    3. On the permission set license’s detail page, click **Assign Users**.
    4. Select the users that you want to assign, then click **Assign**.

Add the related permission to a permission set and then assign that permission set to the user.

#### See Also

- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5 "Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.")
- [Remove a Permission Set License from a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_remove.htm&release=264.0.0&type=5 "First remove or modify the relevant assigned permission sets that require the license, and then remove the assigned permission set license. This unassignment happens automatically in most scenarios, but you can also remove permission set licenses manually if needed.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&release=264.0.0&type=5 "You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.")