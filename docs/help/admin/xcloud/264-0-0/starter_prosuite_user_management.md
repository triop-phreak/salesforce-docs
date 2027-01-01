---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 832f478727403d2ca0d7d18aaae54b4c3e6e20ae9b97351c7af1bbe4b667d2ee
title: User Management in Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_user_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_user_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3db97480592395c0c84750c2f55ad210b273ad9013a9e7bfc60c7b22fc93fc7f
description: Assign and manage user access easily with a simple user management window and standard permission set groups. Review how permission set group recalculation statuses can help you make sure that users have the latest permissions.
products:
  - Cross Cloud
release: "264"
---
# User Management in Salesforce Suites

Assign and manage user access easily with a simple user management window and standard permission set groups. Review how permission set group recalculation statuses can help you make sure that users have the latest permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

To quickly add users and grant them permissions, access the user management window by selecting Users from the Quick Settings menu. Only admin users can perform this task.

In Free and Starter Suites, you can add new users, send invites, and deactivate users from the Quick Settings menu. In Pro Suite, you can add new users, send invites, deactivate users, and assign permission set groups from the Quick Settings menu. You can also clone users to quickly give new users access to similar permissions. As your list of users grows, filter or quick search to find the information you need.

![Access the user management window from the Quick Settings panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/Quick_Settings_users.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_tip.png)

Tip Keep track of how many user licenses you have. From Advanced Setup, in the Quick Find box, enter Company Information, and then select **Company Information** to view the remaining number of user licenses. Review this periodically and purchase additional licenses in the Your Account app as needed.

## Permission Set Groups

Starter and Pro Suite come with standard permission set groups to simplify user management. Permission set groups are bundles of permission sets that grant users access to features based on the tasks they must perform.

In Starter, new users that you add are automatically granted the standard General Users permission set group. This permission set group allows them to perform sales, service, marketing, and commerce tasks. A user with the System Administrator profile can manage this permission assignment in Advanced Setup. In Pro Suite, you can customize access with additional standard permission set groups for Sales Users, Service Users, Marketing Users, and Commerce Users.

![Assign a user to permission set groups.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_prosuite_assignpermissionsetgroups.png)

## Permission Set Groups Status and Recalculation

A permission set group calculates the combined permissions from its included permission sets, which give users access to certain features and tasks. Permission set groups automatically calculate when Salesforce or you make changes to their included permission sets. Users assigned to a permission set group keep the combined permissions of that group as of the last completed calculation.

The permission set group status indicates whether the calculation and resulting permissions in the group are up-to-date and available for the assigned users.

If user permission errors appear in the user management window or a permission set group has a status of Failed, you can manually recalculate a permission set group in Advanced Setup. Search for the permission set group in the Quick Find box. On the permission set group’s detail page, click **Recalculate.**

Review these guidelines if your permission set recalculation has a status of Failed.

- Determine whether a recent change to the permissions, access settings, or components enabled in one of the permission sets is causing the failure.
- If your permission set group references a managed package component, and the managed package gets into an inactive state, the permission set group recalculation fails. If you use managed packages, verify that they aren’t expired.
- While a permission set group is in a failed state, changes aren’t propagated to the combined permission page. Users assigned to the group don’t have updated permissions.

If errors persist after you attempt to manually recalculate, [contact Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=000393090&type=1&language=en_US).

#### See Also

- [Permission Set Group Status and Recalculation](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_status_recalc.htm&type=5&language=en_US)