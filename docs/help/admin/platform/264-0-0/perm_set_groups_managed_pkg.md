---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0fc59573378b2859e4f1305f6f0e41b6075cbbb38bc234f29618890c54aea60
title: Permission Set Groups from Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_managed_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_managed_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72838ec886219f51f2681522fc3783114b32f8c25861a0b3970e00bc04b87440
description: Partners can organize permissions into permission set groups to include in managed packages. Understand how to work with permission set groups installed from managed packages.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Set Groups from Managed Packages

Partners can organize permissions into permission set groups to include in managed packages. Understand how to work with permission set groups installed from managed packages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Keep these considerations in mind when working with permission set groups installed from managed packages:

- To install or uninstall a package with permission set groups, a subscriber must have permission set groups enabled.
- Permission set groups installed from managed packages don’t count against the maximum number of groups created. The limit on the number of created and installed permission set groups varies by edition.
- Certain Salesforce editions don’t allow you to create or customize permission set groups. In these instances, permission set groups from managed packages can be installed and used.
- A permission set group installed from a managed package has the namespace of the package to avoid any naming collision with a local group that has the same name.
- To delete a permission set group from an installed managed package, first uninstall the package.
- You can add and delete local permission sets in permission set groups installed from a managed package.
- You can’t remove the permission sets included in a permission set group installed from a managed package.

Keep in mind that you can install a package with a permission set group and then add a muting permission set to it. Any permissions in the muting permission set disable those permissions for the group. Using a muting permission set with a packaged permission set group lets you easily customize permissions for a specific group of users and business needs.

Users outside of the permission set group who are assigned to the permission sets remain unaffected. And any permission sets in the group whose permissions are muted remain unaffected outside of the group.

Muting can be valuable with managed packages. Suppose you receive an automatic update from an ISV or Salesforce partner for a managed package you subscribe to. But you aren’t ready to enable a new feature now made available by a managed permission set. You can still receive the update and its benefits while muting anything in permission set groups that you’re not ready to adopt.

#### See Also

- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job personas or roles. Permission set groups make managing access easier when you're maintaining multiple personas with overlapping permissions.")