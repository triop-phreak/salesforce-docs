---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760c1cbda7dd02abdcfc595fe5d15ee223c249a04dafa4000dd62a205e8a7199
title: Public and Personal Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/user_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3bfd8e06ea2bce6a5d096088b844fc99a9591bc566deb67a7b48b131ec11b57
description: A group consists of a set of users. A group can contain individual users, other groups, or the users in a particular role or territory. It can also contain the users in a particular role or territory plus all the users below that role or territory in the hierarchy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Public and Personal Groups

A group consists of a set of users. A group can contain individual users, other groups, or the users in a particular role or territory. It can also contain the users in a particular role or territory plus all the users below that role or territory in the hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

There are two types of groups.

- Public groups—Administrators and delegated administrators can create public groups. Use public groups to streamline sharing records with users in different parts of your company that aren't aligned with a single role. For example, you want to share the same opportunity records with Sales Reps in different regions, each of which is represented by a separate role. There are a few individual users who must also have access. Instead of creating separate sharing rules, you can create one public group with all of these roles and the individual user added that serves as the sharing rule target. You can use public groups in the following ways:
    - To set up default sharing access via a [sharing rule](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&type=5&language=en_US)
    - To [manually share](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records.htm&type=5&language=en_US) your records with other users
    - To give access to [report and dashboard folders](https://help.salesforce.com/s/articleView?id=analytics.rd_folders_share_enhanced.htm&type=5&language=en_US)
    - To share list views
    - To add multiple users to a [Salesforce CRM Content library](https://help.salesforce.com/s/articleView?id=experience.admin_files_libraries_add_members.htm&type=5&language=en_US)
    - To assign users to [specific actions in Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&type=5&language=en_US)
- Personal groups—Each user can create groups for their personal use in manual shares, unlike public groups, which require setup from users with the appropriate permissions. For example, a user can create a personal group to share records with a subgroup of their team that's tasked with a specific project. Personal groups are available only in Salesforce Classic.

You can also include external Experience Cloud site users in your public groups. For example, you must share certain records with partner users that are all associated with different accounts. Create a public group and add all the needed partner users, then create a single sharing rule that targets this public group. You don't need to create multiple sharing rules targeting the role of the partner users in each account.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Permission set groups consist of permission sets rather than users. Permission set groups bundle permission sets based on job functions or tasks. To learn more about permission set groups and why you use them, see [Permission Set Groups](https://help.salesforce.com/articleView?id=perm_set_groups.htm&language=en_US).

- **[Public Group Considerations](https://help.salesforce.com/s/articleView?id=platform.user_groups_considerations.htm&release=264.0.0&type=5)**  
    For organizations with a large number of users, consider these tips when creating public groups to optimize performance.
- **[Group Member Types](https://help.salesforce.com/s/articleView?id=platform.users_group_member_types.htm&release=264.0.0&type=5)**  
    Many types of groups are available for various internal and external users.
- **[Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&release=264.0.0&type=5)**  
    Create public groups to help configure your users’ access to records and other features. Only administrators and delegated administrators can create and edit public groups.
- **[View the Public Group Access Summary](https://help.salesforce.com/s/articleView?id=platform.public_group_access_summary.htm&release=264.0.0&type=5)**  
    With the Public Group Access Summary, see the sharing rules, report and dashboard folders, and list views where this public group is used to grant access. You can also see the other public groups that it’s added to. The public group can be referenced in other features not listed in this summary.
- **[Manage Public Group Membership](https://help.salesforce.com/s/articleView?id=platform.manage_public_group_membership.htm&release=264.0.0&type=5)**  
    In public groups, you can assign and remove members such as users, other groups, roles, and portal roles. Where you manage public group membership depends on the type of updates that you’re making.
- **[View Group Lists](https://help.salesforce.com/s/articleView?id=platform.users_groups_view.htm&release=264.0.0&type=5)**  
    View and edit information about a group and its members.
- **[Monitor Public Group Members with Reports](https://help.salesforce.com/s/articleView?id=platform.security_sharing_public_group_reporting.htm&release=264.0.0&type=5)**  
    See all users, roles, roles, territories, and other groups. Create a custom report type before building reports on public group members.
- **[Sharing Records with Manager Groups](https://help.salesforce.com/s/articleView?id=platform.users_managers_only.htm&release=264.0.0&type=5)**  
    Share records up or down the management chain using sharing rules or manual sharing.
- **[Create and Edit Personal Groups](https://help.salesforce.com/s/articleView?id=platform.create_personal_groups.htm&release=264.0.0&type=5)**  
    Use personal groups to make it easier to manually share your records with other users. All users can create and edit their own personal groups in Salesforce Classic. Personal groups aren’t available in Lightning Experience.