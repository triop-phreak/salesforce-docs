---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dd815c5812426a50b2024890d0582b541424a2f6158f9912a1381a0f81e5112
title: Muting Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_muting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5a5e3bd22a3a0efba1e21e779d39a088e834b37ba86a6be8dffc628cbc2a3de
description: Use a muting permission set to mute, or disable, selected permissions in a permission set group. If you don’t want to assign users all of the permissions in a permission set included in a permission set group, you can use a muting permission set.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Muting Permission Sets

Use a muting permission set to mute, or disable, selected permissions in a permission set group. If you don’t want to assign users all of the permissions in a permission set included in a permission set group, you can use a muting permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

You can have up to one muting permission set per permission set group. You can mute object, field, and user permissions and other access settings. By using muting permission sets, you can avoid creating similar permission sets with slight variations on the included permissions. Instead, you can include all permissions related to a task or feature in the permission set that your different users require. Then, use a muting permission set in the persona-based permission set group to ensure that users have only the permissions they need for their role.

When you mute a permission in a permission set group, the muting affects only users assigned to the permission set group, not users assigned directly to a permission set outside of the permission set group. In addition, the muting permission set applies only to its related permission set group. For example, a user is assigned a permission set group that has muted permissions. If the user is assigned the same permissions via a profile, permission set, or different permission set group, the user still has these permissions despite the muting permission set.

For example, you have a permission set group called Sales Staff Users that contains three permission sets. One permission set enables the Delete object permissions on Accounts and Opportunities, but you don’t want the permission set group’s members to have these Delete permissions. However, another permission set group also references this permission set, so you don’t want to remove the Delete permissions.

![Conceptual diagram of a muting permission set being added to an existing permission set group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/psg_mute_delete1_small.png)

Instead of creating another permission set, create a muting permission set. Mute the Delete permissions on Accounts and Opportunities, and the assigned permission set group users no longer have the permission for these objects via this group. However, users assigned to the permission set outside of the group retain the ability to delete on the objects.

![Conceptual diagram of a permission set group with a muted permission.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/psg_mute_delete3_small.png)

Muting permission sets are also useful if you install a managed package, but it includes features that you’re not ready to adopt yet. For example, you create a permission set group and then add a managed permission set installed from a managed package to it. You receive an automatic update for the package, but you aren’t ready to enable a new field that’s now available in the managed permission set. Use a muting permission set to mute this field permission in the permission set group while still receiving the update and the other benefits it offers.

- **[Mute a Permission in a Permission Set Group](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_mute.htm&release=264.0.0&type=5)**  
    You can mute one or more permissions in a permission set group. If you mute a permission in a permission set group, only the permission set group is affected. The permission sets themselves aren’t affected.
- **[Permission Set Group Muting Dependencies](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting_dependencies.htm&release=264.0.0&type=5)**  
    When you mute a permission in a permission set group, the muted permission impacts permissions that depend on it within the group. Understand how muting dependencies work and the effects of muting permissions on your users.