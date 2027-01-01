---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245f628da30f8df30faa9b310a03e7fe2e5dbeefb7d58db4b43748bbf6cd7027
title: User Access Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_user_access_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08ca4c192e64a1998ab34a9755c09a261bdea6d640e57195ff996c85f86dd289
description: With user access policies, you define aggregated access for your users in a single operation. Automate your users’ assignments to permission set licenses, permission sets, permission set groups, package licenses, queues, and public groups. You can create policies that grant or remove access whenever users are created or updated, or in a one-time manual migration.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Access Policies

With user access policies, you define aggregated access for your users in a single operation. Automate your users’ assignments to permission set licenses, permission sets, permission set groups, package licenses, queues, and public groups. You can create policies that grant or remove access whenever users are created or updated, or in a one-time manual migration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

Watch how you can create user access policies to manage your users’ access to data.

Managing your users’ access can be a difficult task because there are so many features that you can assign. You can streamline and simplify your user management by creating user access policies. There’s no need to separately assign your users licenses, permission sets, public groups, and other features. Instead, you can assign (or remove) features all at once.

![Diagram of user access policies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_access_policy_after.png)

## Manual User Access Policies

By default, a user access policy is a one-time process to grant or revoke bulk access for designated users. Use this option to run a single update on a group of selected users. For large groups of users, you can run the user access policy as an asynchronous process.

For example, you're migrating permissions for a group of users from a profile to permission sets and permission set groups. Create filters to identify the users assigned to the profile. Then create actions in the user access policy to add access to the appropriate permission sets and permission set groups.

## Active User Access Policies

Use an active user access policy to automatically grant or revoke user access. An active user access policy automatically runs off a triggered event, such as a created or updated user record. If users meet the criteria for multiple active policies, the policy with the lowest Order value is applied.

For example, you want to automate the assignment of multiple access mechanisms for Sales Reps in your org. You create a user access policy and set the trigger type to “Create and Update” so that it targets both new users and existing users whose role has changed. You create a filter to identify users who have the Sales Rep role. Then you create actions to grant these users the permission set licenses, permission sets, and permission set groups that they require to do their everyday tasks.

On the detail page for each user access policy, you can see recent user access changes applied by the policy.

- **[Manually Grant or Revoke Access with a User Access Policy](https://help.salesforce.com/s/articleView?id=platform.perm_manual_user_access_policies.htm&release=264.0.0&type=5)**  
    Migrate or change users’ assignments to access mechanisms with a one-time, manual application of a user access policy.
- **[Automatically Grant or Revoke Access with a User Access Policy](https://help.salesforce.com/s/articleView?id=platform.perm_active_user_access_policy.htm&release=264.0.0&type=5)**  
    Grant or revoke access for a specified set of users through a triggered event, such as a created or updated user record.
- **[User Access Policy Considerations](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policy_considerations.htm&release=264.0.0&type=5)**  
    Be aware of these considerations and special behaviors for user access policies.