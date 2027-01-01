---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 410e72db2094edb7595fb3334d651e9a9784ce43abe68333f19935503cb6e2e5
title: Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_advanced_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_advanced_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7a97310b312da00b29fef92d333b46df5e54daf9142a8d989778c3431ee15fa
description: Reach every active member of an assigned group or queue in Slack through direct messages or channels. Keep approvals moving during planned absences with Advanced Approval Delegation. Protect sensitive approval work items in multistep approvals with separate sharing settings that limit reviewer visibility.
products:
  - Cross Cloud
release: "264"
---
# Advanced Approvals

Reach every active member of an assigned group or queue in Slack through direct messages or channels. Keep approvals moving during planned absences with Advanced Approval Delegation. Protect sensitive approval work items in multistep approvals with separate sharing settings that limit reviewer visibility.

- **[Extend Slack Approval Notifications to Group and Queue Members](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_slack_notifications.htm&release=264.0.0&type=5)**  
    Reach every active member of an assigned group or queue via Slack notifications. Each active member receives a direct message regarding the approval request. Approval designers can also configure their approval workflows to post request notifications to a Slack channel. If you turn on Dynamic Approval Notifications, the direct message includes an AI-generated summary of the approval request. Previously, approval steps assigned to groups or queues didn't generate Slack notifications.
- **[Keep Approval Workflows Moving with Advanced Approval Delegation](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_approval_delegation.htm&release=264.0.0&type=5)**  
    Prevent approval delays during planned absences by using Advanced Approval Delegation. Reviewers can assign their responsibilities to a user, group, or queue for a defined period or indefinitely by creating approval delegation records. When you turn on Advanced Approval Delegation, delegations configured on reviewer user records no longer apply. Reviewers must create approval delegation records to set up their delegations.
- **[Limit Approval Work Item Visibility to Keep Review Steps Confidential](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_work_item_sharing.htm&release=264.0.0&type=5)**  
    Prevent reviewers at one step from viewing the work items assigned to reviewers at other steps. You can now set the sharing model to private to control who can view each work item, independent of approval submissions. By default, access to an approval submission extends to all its associated work items. To grant read access to other users or groups, create criteria-based sharing rules on the approval work item object.
- **[New Objects in Advanced Approvals](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_new_changed_objects.htm&release=264.0.0&type=5)**  
    Store and access more data with the new Advanced Approval objects.