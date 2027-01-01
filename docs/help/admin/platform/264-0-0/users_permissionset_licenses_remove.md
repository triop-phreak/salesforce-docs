---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b92f034bc774aa90dc09a7230a38f12c124d96a01a4af26c6ce41f328c5a0f23
title: Remove a Permission Set License from a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_permissionset_licenses_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d22e61715ca4948bcc33104bc09a20c6ac9d84c586d6457b561e2257b56df76
description: First remove or modify the relevant assigned permission sets that require the license, and then remove the assigned permission set license. This unassignment happens automatically in most scenarios, but you can also remove permission set licenses manually if needed.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Remove a Permission Set License from a User

First remove or modify the relevant assigned permission sets that require the license, and then remove the assigned permission set license. This unassignment happens automatically in most scenarios, but you can also remove permission set licenses manually if needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57898e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57898e75 ">To remove a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57898e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important When you unassign a permission set or permission set group from a user, the related permission set license assignments are automatically removed in most cases. Automatic unassignment doesn't occur when updates are made via user access policies, when the user requires the license through another permission set, when removing a licensed permission set from a permission set group, or when unassigning 50 or more permission sets or permission set groups at once. In these scenarios, follow the steps in this topic.

1. Identify the permission that requires the permission set license that you want to remove.
2. Make sure that permission isn’t assigned to the user through a permission set. You can do that in one of these ways.
    
    - Remove the permission from the permission sets assigned to the user
    - [Remove the permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&release=264.0.0&type=5 "You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.") from the user’s assigned permission sets
3. To remove a permission set license from a single user:
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the name of the user whose permission set license you want to remove.
    3. In the Permission Set License Assignments related list, click **Del** next to the permission set license that you want to remove, and then click **OK**.
4. To remove a permission set license from multiple users:
    1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Scroll down to the Permission Set Licenses section.
    2. Click the name of the permission set license you want to remove.
    3. On the permission set license’s detail page, click **View Users**.
    4. Select the users that you want to remove assignments for. Click **Remove Assignments** and then click **OK**.

#### See Also

- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5 "Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.")
- [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&release=264.0.0&type=5 "View information about the permission set licenses that you purchased and manage user assignments.")
- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&release=264.0.0&type=5 "You might need to assign a permission set license to a user before you can assign certain permissions.")