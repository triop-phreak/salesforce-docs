---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04891800d8251b01e411eff8fcdae4cdf7cea53717045d84a54627d140ecef4c
title: Fundraising Editions and Permissions in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_editions_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36672840b39eccbabb4eb51aeb6a55386faf821f3d570ed1cd59d85e6faab363
description: Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.
products:
  - Education Cloud
release: "264"
---
# Fundraising Editions and Permissions in Education

Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.

- [User Interface](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Required Fundraising Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5)

## User Interface

Fundraising is available in Lightning Experience.

## Editions

Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions with Education Cloud

## Required Fundraising Permissions

To use Fundraising, Salesforce admins and users need the user permission Fundraising User. Typically, a Salesforce admin assigns a permission set or permission set group, which includes this user permission.

1. Clone the Education Cloud Full Access permission set.
2. Edit the cloned permission set and update the system permissions to include Fundraising User.
3. Assign this permission set to your users.
4. For each user, edit their user record and select **Marketing User**.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

SEE ALSO:

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&language=en_US)