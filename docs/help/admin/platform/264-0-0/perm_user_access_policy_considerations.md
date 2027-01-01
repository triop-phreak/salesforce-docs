---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbfc08cdf2f6b5091391fedf0a5e65b383fe87b2bec4cc53a18523b63d9fd475
title: User Access Policy Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_user_access_policy_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policy_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1de81a7a63f5ff03305ca054a6341e77389badacbc1fdac07a165c6970268c43
description: Be aware of these considerations and special behaviors for user access policies.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Access Policy Considerations

Be aware of these considerations and special behaviors for user access policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

## General

- An action performed by a user access policy can’t trigger another user access policy.
- If you revoke access to permission set licenses or managed package licenses, the number of used licenses displayed on the Company Information or Installed Packages Setup pages doesn’t always reflect these updates.
- The Recent User Access Changes section shows only changes applied by the policy that are still in effect. If access changes applied by a policy are later overridden, either by another user access policy or a manual operation, those changes are no longer displayed under Recent User Access Changes.
- We recommend that you use the enhanced interface, which is enabled by default when you enable user access policies. If you create user access policies using the enhanced interface then switch back to the original interface, you can overwrite the data in your policies. This behavior occurs because there are additional policy fields in the enhanced interface.
- You can edit the default user access policies list view to add or remove fields. To make managing active policies easier, we recommend that you add the Order field.
- If the policy's user criteria targets a public group or queue, the policy is only applied to individual users directly added to the public group or queue. The policy isn't applied to users added to the public group or queue via roles, territories, or nested public groups.
- In general, public group membership updates that affect many users can lead to long sharing recalculations, timeouts, or group membership locks. You can experience issues if several policies make updates of this kind simultaneously, or if you manually update public group membership at the same time. In these situations, we recommend that you defer sharing calculations before applying policies or making updates. After the policy is applied and related updates are made, you resume sharing calculations and complete a full sharing rule recalculation so that your changes are reflected. For more information, see [Defer Sharing Calculations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_defer_sharing_calculations.htm&release=264.0.0&type=5 "Performing a large number of configuration changes can lead to very long sharing rule evaluations or timeouts. To avoid these issues, a Salesforce admin can suspend sharing calculations, specifically for sharing rules and group membership, then resume calculations during an organization's maintenance period.") in Salesforce Help.

## Active Policies

- You can have up to 200 active user access policies at a time. To optimize performance, we recommend that you create only the user access policies necessary for your business requirements.
- If your active user access policies have complex or numerous filters, it can take more time for them to be applied.
- If a user record creation or update triggers more than one user access policy, the policy with the lowest Order value is applied.
- An active policy is applied to existing users only when their records are updated to match the policy’s criteria. For example, if your policy has a filter on the user’s department, the policy is only applied to users whose department changes to match the criteria. The policy isn’t applied to users whose department already matches the criteria.
- If your active user access policy assigns licenses, but you don’t have enough licenses to assign to users, this assignment failure is noted in the Recent User Access Changes.

#### See Also

- [User Access Policies](https://help.salesforce.com/s/articleView?id=platform.perm_user_access_policies.htm&release=264.0.0&type=5 "With user access policies, you define aggregated access for your users in a single operation. Automate your users’ assignments to permission set licenses, permission sets, permission set groups, package licenses, queues, and public groups. You can create policies that grant or remove access whenever users are created or updated, or in a one-time manual migration.")
- [Manually Grant or Revoke Access with a User Access Policy](https://help.salesforce.com/s/articleView?id=platform.perm_manual_user_access_policies.htm&release=264.0.0&type=5 "Migrate or change users’ assignments to access mechanisms with a one-time, manual application of a user access policy.")
- [Automatically Grant or Revoke Access with a User Access Policy](https://help.salesforce.com/s/articleView?id=platform.perm_active_user_access_policy.htm&release=264.0.0&type=5 "Grant or revoke access for a specified set of users through a triggered event, such as a created or updated user record.")