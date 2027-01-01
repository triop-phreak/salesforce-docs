---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a26c912086534f8f4d03899577ea4c17e8048b58b4a6c3ad58fb1daf9ce0f28e
title: Fundraising Editions and Permissions in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_editions_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6cb5f76a889e5320990e54bed449a85e2c168f71455c905ff32584bf6692b1b
description: Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.
products:
  - Nonprofit
release: "264"
---
# Fundraising Editions and Permissions in Nonprofit

Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.

- [User Interface](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Required Fundraising Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&release=264.0.0&type=5)

## User Interface

Fundraising is available in Lightning Experience.

## Editions

Available in: **Enterprise**, **Unlimited**, and **Developer** Editions with Nonprofit Cloud.

## Required Fundraising Permissions

To use Fundraising, Salesforce admins and users need the user permission Fundraising User. Typically, a Salesforce admin assigns a permission set or permission set group, which includes this user permission.

  
| Product | Permission Set or Permission Set Group | Notes |
| --- | --- | --- |
| Nonprofit Cloud | FundraisingAccess permission set | This permission set gives access to the Fundraising permission set license, user permissions, and all objects and fields. |
| Nonprofit Cloud | Fundraising\_User permission set group | Assign this permission set group to people who use Fundraising features. Provides access to all Fundraising features and related pages. Some features require enablement. |
| Nonprofit Cloud | Fundraising\_Admin permission set group | Assign this permission set group to Salesforce admins who set up and configure Fundraising. Provides access to all Fundraising features and related pages, plus permission sets to configure Data Processing Engine and Omnistudio. |
| Nonprofit Cloud | FundraisingExperienceCloud | Assign this permission set to give Experience Cloud users access to select Fundraising objects and components. |

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

SEE ALSO:

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&language=en_US)