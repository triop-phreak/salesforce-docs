---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ed00c6c3fa25ed48bb8fb412b690892a3e36ad7d36dff3370bc6bb92ac9c08e
title: Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_permissionset_licenses_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890c99370e761cde88fcdca5ef60d71f47ad421dcbeaf70764b3cf2b7457e6f9
description: Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Set Licenses

Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The availability of each permission set license depends on the edition requirements for permission sets and the related feature.</td></tr></tbody></table>

For example, you previously assigned a user a Salesforce Platform user license, which entitled the user to the objects and functionality required for the user’s day-to-day tasks. You now want this user to have access to Lightning console apps, which isn’t included in their user license. You purchase and assign a Lightning Console permission set license to the user, which allows them to be granted the Lightning Console User permission. After you grant this user this permission via a permission set, the user can use Lightning Console apps.

Permission set licenses and permission sets have different purposes.

- Permission set licenses extend the functionality of user licenses. With permission set licenses, you can assign more permissions to users than their user license supports.
- Permission sets extend users’ functional access without changing their profiles.

Said another way, users’ assigned licenses define the maximum functionality available to them. Admins use permission sets to control the subset of permissions that each user has, so that each license can be tailored to fit numerous different user roles. For users to access additional license functionality, they must both be assigned the permission set license and a permission set containing the feature permissions. If you assign users permissions via a permission set and they don’t have the required licenses, you receive an assignment error.

Some permission set licenses come with auto-generated standard permission sets, which make the administration process easier. When you assign users the standard permission set, these users are automatically assigned the related permission set license. For info on specific permission set licenses, see the related feature documentation.

- **[View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&release=264.0.0&type=5)**  
    View information about the permission set licenses that you purchased and manage user assignments.
- **[Create a Permission Set Associated with a Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_and_perm_sets.htm&release=264.0.0&type=5)**  
    For users to access license functionality, they must both be assigned the permission set license and a permission set containing the feature permissions.
- **[Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&release=264.0.0&type=5)**  
    You might need to assign a permission set license to a user before you can assign certain permissions.
- **[Remove a Permission Set License from a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_remove.htm&release=264.0.0&type=5)**  
    First remove or modify the relevant assigned permission sets that require the license, and then remove the assigned permission set license. This unassignment happens automatically in most scenarios, but you can also remove permission set licenses manually if needed.

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")