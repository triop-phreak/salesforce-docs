---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbb0ddf015f1439c0a1ae59fb437f7841a9aab1f49c58c25358e0bd64660d500
title: Revoke Permissions and Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/permissions_revoking_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.permissions_revoking_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4f60155b15257d2ea9ea9dd0cee8438cdf44a04b129a9dbbca19e3c876a8873
description: You can use profiles, permission sets, and permission set groups to grant access but not to deny access. Permissions granted from profiles, permission sets, and permission set groups are honored. For example, if Transfer Record isn't enabled in a profile but is enabled in a permission set, the assigned user can transfer records regardless of whether the user owns them. To revoke a permission, you must remove all instances of the permission from the user.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Revoke Permissions and Access

You can use profiles, permission sets, and permission set groups to grant access but not to deny access. Permissions granted from profiles, permission sets, and permission set groups are honored. For example, if Transfer Record isn't enabled in a profile but is enabled in a permission set, the assigned user can transfer records regardless of whether the user owns them. To revoke a permission, you must remove all instances of the permission from the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41627e86">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41627e89">Consequence</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41627e86 ">Disable a permission or remove an access setting in the profile and any
            permission sets and permission set groups that are assigned to the user.</td>

          <td data-label="Consequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d41627e89 ">The permission or access setting is disabled for all other users assigned to the
            profile, permission sets, or permission set groups.</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d41627e86 ">
            <p>If a permission or access setting is enabled in the user's profile, assign a
              different profile to the user.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">If the permission or access setting is
              enabled in any permission sets or permission set groups that are assigned to the
              user, remove the permission set and permission set group assignments from the
              user.</p>
          </td>

          <td data-label="Consequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d41627e89 ">The user may lose other permissions or access settings associated with the
            profile, permission sets, or permission set groups.</td>

        </tr>
      </tbody>
    </table>

To see a user’s assigned permissions, from the Users page in Setup, select a user, and then click **View Summary**. To see all included permissions in a permission set or permission set group, on the detail page for the specific permission set or permission set group, click **View Summary**. To see all users assigned to a permission set or permission set group, on the detail page, click **Manage Assignments**.

To resolve the consequence in either case, consider all possible options. For example, you can clone the assigned profile or any assigned permission sets where the permission or access setting is enabled. Then, disable the permission or access setting, and assign the cloned profile or permission sets to the user. Another option is use muting permission sets in permission set groups to mute selected permissions for the users assigned to the permission set group.

When possible, we recommend that you use permission sets and permission set groups to manage your users’ permissions. Because you can reuse smaller permission set building blocks, you can avoid creating dozens or even hundreds of profiles for each user and job function.

#### See Also

- [Permissions and Access Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_about_users_access.htm&release=264.0.0&type=5 "User, object, and field permissions and access settings can be specified in profiles and permission sets. To use them effectively, understand the differences between profiles and permission sets.")
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&release=264.0.0&type=5 "You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.")