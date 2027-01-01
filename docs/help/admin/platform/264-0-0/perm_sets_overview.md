---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0a8ab21356652052b0d9bbc4af443c49337ada98584561af174e7051467adf
title: Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b04564fb8f825096c2e7b5b4651c0b3034fe0412d09ce41f6e242c7b34fb3ff3
description: A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Sets

A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Watch how you can grant users permissions using permission sets.

Users can have only one profile but, depending on the Salesforce edition, they can have multiple permission sets. You can assign permission sets to various types of users, regardless of their profiles.

Create permission sets to grant access for a specific job or task, regardless of the primary job function or title of the users they’re assigned to. For example, let’s say you have several users who must delete and transfer leads. You can create a permission set based on the tasks that these users must perform and include the permission set within permission set groups based on the users’ job functions.

If a permission isn’t enabled in a profile but is enabled in a permission set, users with that profile and permission set have the permission. For example, if Manage Password Policies isn’t enabled in a user’s profile but is enabled in one of their permission sets, they can manage password policies.

A permission set's overview page provides an entry point for all of the permissions in a permission set. To open a permission set overview page, from Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets** and select the permission set you want to view. To see the permission set’s enabled object, user, field, and custom permissions and which permission set groups it’s included in, click **View Summary**.

- **[Guidelines for Creating Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_sets_best_practices.htm&release=264.0.0&type=5)**  
    Review these recommendations on setting up your permission sets and permission set groups.
- **[Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&release=264.0.0&type=5)**  
    Create permission sets that contain the permissions necessary for your users to complete a specific job or task.
- **[Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&release=264.0.0&type=5)**  
    Configure object, field, and user permissions as well as other access and feature settings in permission sets.
- **[Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&release=264.0.0&type=5)**  
    You can assign permission sets to a single user from the user detail page or assign multiple users to a permission set from any permission set page.
- **[Manage Permission Sets in the Enhanced Permission Set List View](https://help.salesforce.com/s/articleView?id=platform.enhanced_permission_set_list_view.htm&release=264.0.0&type=5)**  
    Manage permission sets more easily with improved search options and advanced filtering with the Enhanced Permission Set List View.
- **[Types of Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_types.htm&release=264.0.0&type=5)**  
    Salesforce offers several types of permission sets to help your users achieve their business goals.
- **[Permission Set Considerations](https://help.salesforce.com/s/articleView?id=platform.perm_sets_considerations.htm&release=264.0.0&type=5)**  
    Be aware of these considerations and special behaviors for permission sets.
- **[Standard Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_standard.htm&release=264.0.0&type=5)**  
    A standard permission set consists of a group of common permissions for a particular feature associated with a permission set license. Using a standard permission set saves you time and facilitates administration because you don’t need to create a custom permission set. Standard permission sets are managed by Salesforce and can’t be deleted.
- **[Integration Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_integration.htm&release=264.0.0&type=5)**  
    Integration permission sets define the scope of data access by Salesforce integration-related features and services.
- **[Session-Based Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_session_use.htm&release=264.0.0&type=5)**  
    A session-based permission set applies to a specific user session to grant someone functional access to permissions.
- **[Manage Permissions in the Permission Set and Permission Set Group Access Summaries](https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&release=264.0.0&type=5)**  
    To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.
- **[See the Count of Permission Set Groups a Permission Set Is Added To](https://help.salesforce.com/s/articleView?id=platform.perm_sets_group_count.htm&release=264.0.0&type=5)**  
    See how many permission set groups a specific permission set is included in. This count can help you to estimate the potential impact on your users before making a change to a permission set.
- **[Work with Permission Set Lists](https://help.salesforce.com/s/articleView?id=platform.perm_sets_view.htm&release=264.0.0&type=5)**  
    Create list views to help view and manage your permission sets. You can also edit permissions in multiple permission sets at the same time using list views.
- **[Search Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_search.htm&release=264.0.0&type=5)**  
    To quickly navigate to other pages in a permission set, you can enter search terms in any permission set detail page.
- **[Report on Custom Permission Set and Permission Set Group Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_assignment_reporting.htm&release=264.0.0&type=5)**  
    To help you manage users, report on your users’ assigned custom permission set and permission set groups. Create a custom report type before building reports on custom permission set or permission set group assignments.