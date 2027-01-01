---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2638aede61807c52630a323942a527410796e85d3f5504832ba40a361e19f30d
title: Permission Set Group Muting Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_muting_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a3087fd1bee9e9e68fec6d9203edb0fbdd3164869555adde7ca2d79320038e2
description: When you mute a permission in a permission set group, the muted permission impacts permissions that depend on it within the group. Understand how muting dependencies work and the effects of muting permissions on your users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Set Group Muting Dependencies

When you mute a permission in a permission set group, the muted permission impacts permissions that depend on it within the group. Understand how muting dependencies work and the effects of muting permissions on your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Users outside of the permission set group that are assigned directly to the included permission sets remain unaffected by muting. The muting permission set only affect the related permission set group’s users.

Muting permissions in a permission set group offers you granular control over user permission assignments, but keep in mind the impact on dependent permissions. The table details object permission dependencies.

 
| When you mute: | These permissions are also muted: |
| --- | --- |
| Read | Create, Edit, Delete, View All Records, and Modify All Records |
| Edit | Delete and Modify All Records |
| Delete | Modify All Records |
| View All Records | Modify All Records |

When muting user permissions, pay attention to the permission change confirmation message when you save your changes for permission dependencies. For example, if you mute the Activate Contracts permission, then the Delete Activated Contracts permissions is muted as well.

Muting object permissions can also affect user permissions. For example, one of the permission sets in your permission set group includes the Activate Orders user permission. Because Activate Orders requires Read and Edit object permissions on Orders, these object permissions are enabled automatically. If you mute the Edit permission, the Activate Orders user permission is muted as a result.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If you mute the Modify All Data or View All Data user permissions, included object permissions aren’t affected. For example, a permission set has the Modify All Data permission and Create, Read, Edit, and Delete permissions for Accounts. You add the permission set to a permission set group and create a muting permission set that has only Modify All Data muted. As a result, Modify All Data is muted, but the Account object permissions stay enabled. If you don’t want users in the permission set group to have access to objects, you must also explicitly include the specific object permissions in the muting permission set.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

For example, the Sales Staff Users permission set group contains three permission sets and a muting permission set. The muting permission set mutes the Delete permission on Accounts and Opportunities.

![Conceptual diagram of a permission set group with a muted permission.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/psg_mute_delete3_small.png)

When you mute Delete on an object, Modify All Records is automatically muted (even if you didn’t enable it for that object). Modify All Records becomes disabled because it depends on full object access, which is no longer available when you mute Delete.

![Screen shot of Account object permissions with Delete and Modify All muted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/psg_mute_accounts.png)

Similarly, if you mute Read on the object, then Create, Edit, Delete, View All Records, and Modify All Records are muted. If you can’t read object data, then you can’t perform actions such as delete on it.

#### See Also

- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job personas or roles. Permission set groups make managing access easier when you're maintaining multiple personas with overlapping permissions.")
- [Mute a Permission in a Permission Set Group](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_mute.htm&release=264.0.0&type=5 "You can mute one or more permissions in a permission set group. If you mute a permission in a permission set group, only the permission set group is affected. The permission sets themselves aren’t affected.")