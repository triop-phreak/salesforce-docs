---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcf5284b609a1541fc98c037c27bae769ea94f372e8ebfae3cf1da09e86ed531
title: Guidelines for Creating Permission Sets and Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67fad1b60dbb2be7b161b8f2a8a03e07b995422c5753fca617e2293213144824
description: Review these recommendations on setting up your permission sets and permission set groups.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Guidelines for Creating Permission Sets and Permission Set Groups

Review these recommendations on setting up your permission sets and permission set groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

- When possible, assign users the Minimum Access - Salesforce profile, or a clone of it if you’re modifying the included default settings for different users. Then, use permission sets and permission set groups to grant users only the permissions that they require. Apply permission sets to users based on the tasks that they do rather than their job title. Because you can reuse smaller permission set building blocks, you can avoid creating dozens or even hundreds of profiles for each user and job function.
- Create permission sets that include all permissions necessary for a job or task. Then bundle these permission sets into permission set groups that correspond to your user personas. If different personas perform some of the same tasks, you can reuse those permission sets in different permission set groups. If a user has more than one persona, you can assign them multiple permission set groups. Permission set groups make managing access easier when you're maintaining multiple personas with overlapping permissions.
- To remove permissions from a permission set group without affecting the included permission sets, create a muting permission set. You don’t need to create nearly identical permission sets with only those few permissions removed.
- Use a naming structure that clearly identifies the contents of each permission set.
- Configure these permissions and features in permission sets.
    - Apex classes
    - Connected app access
    - Custom permissions
    - Field permissions
    - Object permissions
    - User permissions (app permissions and system permissions)
    - Tab settings
    - Visualforce pages
- Configure these features in profiles.
    - Default apps and record types
    - IP ranges
    - Login hours
    - Page layout assignment
- To grant a user a permission via a permission set or permission set group, the user must have a user license or permission set license that supports the permission. For more information, see [Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&release=264.0.0&type=5 "To enable specific Salesforce functionality for your users, you must choose one user license for each user. To enable more functionality, you can assign permission set licenses and feature licenses to your users or purchase usage-based entitlements for your organization.") in Salesforce Help.
- To set field-level security on permission sets instead of profiles, enable **Field-Level Security for Permission Sets During Field Creation**.
- To set assignments to end on a specific date, enable **Permission Set & Permission Set Group Assignments with Expiration Dates**. For short-term tasks or projects with a fixed end date, you can limit user permissions to match and save time cleaning up your users’ access after the work ends.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example You’re setting up access for your IT Help Desk team. This team views and edits accounts and contacts and creates, views, and edits cases. The team also creates and manages reports. Assign all members on this team the Minimum Access - Salesforce profile. To configure the permissions required to complete these tasks, create these permission sets.

- View and Edit Accounts, which includes read and edit permissions for accounts. You also set the account field permissions so that the team can view and edit the fields required for their work.
- View and Edit Contacts, which includes read and edit permissions for contacts. You also set the contact field permissions so that the team can view and edit the fields required for their work.
- Create, View, and Edit Cases, which includes create, read, and edit permissions for cases. You also set the case field permissions so that the team can view and edit the fields required for their work.
- Create and Manage Reports, which includes the Create and Customize Reports, Report Builder, and Run Reports permissions.

![Permission sets detail page in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_example.png)

Then you add all four permission sets to a new permission set group named IT Help Desk Team Member. If other personas on other teams perform the same tasks, you can reuse these permission sets in different permission set groups designated for these users.

![Permission Set Groups detail page in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_group_example.png)

Before you assign users to the permission set group, you review the fields visible via the included permission set. You realize that you don’t want this team to see the Account Revenue field on account records. But you don’t want to remove the read access for this field from the View and Edit Accounts permission set because other personas who are assigned this permission set through other permission set groups still need this field. You create a muting permission set in the IT Help Desk Team Member permission set group.

![Muting permission set in permission set group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_mute.png)

Then remove read access for the Account Revenue field.

![Detail in edited field permission in muting permission set.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_mute_detail.png)

Your company is making some changes, so you expect higher than usual cases for a few weeks and want more users to assist the IT Help Desk team during this time. You assign these users the IT Help Desk Team Member permission set group as well, but you set an expiration date for the assignment. After the expiration date, these users are automatically unassigned from the permission set group and no longer have the included permissions.

![Setting expiration date for permission set group assignment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_sets_expiration.png)

#### See Also

- [_Salesforce Well-Architected_: Secure](https://architect.salesforce.com/well-architected/trusted/secure)
- [Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&release=264.0.0&type=5 "To enable specific Salesforce functionality for your users, you must choose one user license for each user. To enable more functionality, you can assign permission set licenses and feature licenses to your users or purchase usage-based entitlements for your organization.")