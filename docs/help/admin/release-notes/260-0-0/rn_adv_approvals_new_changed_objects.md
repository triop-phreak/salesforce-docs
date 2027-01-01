---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05862af1a584ad4f1a3cd851c8e6d8d83b6741e56f86358b0fbb9bbc8384c70b
title: New and Changed Objects for Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_adv_approvals_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_new_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71073c1fd8129d506541be9f39c2ce04bcdf2edec236c2094fe47afe5a1c8f54
description: Store and access more data with these new Advanced Approvals objects and changes to existing Advanced Approvals objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Advanced Approvals

Store and access more data with these new Advanced Approvals objects and changes to existing Advanced Approvals objects.

**Store the mapping that links specific user-created email templates to different notification events within a workflow**

Use the new ApprovalAlertContentDef object.

**Manage the notification systems asynchronously for a workflow**

Use the new AppvlWorkItemNtfcnEvent object.

**Specify whether custom logic automatically approves an approval work item in a workflow**

Use the new DoesUseCustomAutoAppvlLogic field on the existing ApprovalWorkItem object.

**Specify whether a condition should be skipped in the auto-approval evaluation**

Use the new IsExcludedFromAutoApproval field on the existing ApprovalWorkItemCondition object.