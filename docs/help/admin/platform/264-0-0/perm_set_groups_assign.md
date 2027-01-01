---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38f91f6e2258b033a1f3a4ad1a8195a9594ecae233523cf3fd139995bd52acb
title: Assign Permission Set Groups to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f34e43d50786045f877e6b56a1f2c6faf0d0125b5d7b8ff4e6e4f4665a33d453
description: After you create a permission set group and add permission sets to it, assign the group to users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign Permission Set Groups to Users

After you create a permission set group and add permission sets to it, assign the group to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53125e92">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53125e92 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53125e92 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important You can assign users only to permission set groups that have a status of Updated.

If permissions in the group require a permission set license, assign the permission set license to users before you assign the group to them. After you remove a permission set group from a user, related permission set license assignments are automatically removed in most cases. Automatic unassignment doesn't occur when updates are made via user access policies, when the user requires the license through another permission set, when removing a licensed permission set from a permission set group, or when unassigning 50 or more permission set groups at once.

You can also assign permission set groups to a single user on the user’s detail page in the Permission Set Group Assignments related list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Certain types of users, such as guest, Self-Service, integration, and system users, aren’t available in the Manage Assignments page. To view or manage these users, use the PermissionSetAssignment API object.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Add user Mary Green to the ‘Service Cloud Users’ permission set group.” For more information, see [User Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_management.htm&language=en_US).

## Manage Permission Set Group Assignments in the Detail Page

You can view and manage a specific permission set group’s assignments for one or more users from its detail page.

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**. Click the permission set group name in the list view.
2. Click **Manage Assignments** and then **Add Assignments**.
3. Select each user to whom you want to assign the group, and then click **Next**.
4. Optionally, select an expiration date for the user assignment to expire.
5. Click **Assign**. When the update is complete, the permission set group status changes to Updated.

You can also remove permission set group assignments from the Manage Assignments page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note It’s possible to assign inactive users to permission set groups, but this practice isn’t recommended. If you’re troubleshooting errors related to permission set group assignments, make sure to check if an inactive user is causing the issue.

## Manage Permission Set Group Assignments in the User Access Summary

If you’re viewing and managing permission set group assignments for an individual user, it’s most efficient to use the user’s access summary.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user, and then click **View Summary**.
3. Under the Permission Sets section, go to the **Permission Set Group Assignments** tab. You can view the user’s assigned permission set groups.
4. To add a user to permission set groups, click **Add**.
5. To remove a user from permission set groups, select one or more permission set groups, and then click **Remove**.

To help you manage the permission set assignments more easily, you can search the list by Label or API Name and sort it by Label or Date Assigned.