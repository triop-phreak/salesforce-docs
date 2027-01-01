---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb9a98eda1174cdef390761977cb6cfd303fe9137fb7daef396bd1c48b127b55
title: Require Unanimous Approval for Approval Steps Assigned to Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_automated_approvals_unanimous_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_unanimous_approvals.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f957b9a43687ee5882608eb39aabf8618ca3c8b30378041c1e6f6925302c51f5
description: Require all group members to approve their work items before an approval step can proceed. When you configure an approval step with unanimous approval, every member receives an approval work item. If any member rejects, the approval step is rejected. If all members approve, the approval step is approved.
products:
  - Cross Cloud
release: "262"
---
# Require Unanimous Approval for Approval Steps Assigned to Groups

Require all group members to approve their work items before an approval step can proceed. When you configure an approval step with unanimous approval, every member receives an approval work item. If any member rejects, the approval step is rejected. If all members approve, the approval step is approved.

**Where:** This change applies to Lightning Experience. It’s available in Enterprise, Performance, Unlimited, all Einstein 1, and Developer editions.

**Why:** Previously, an approval step assigned to a group was completed when the first member responded. To require input from multiple people, you created a separate approval step for each approver. Now, manage multi-stakeholder reviews and compliance requirements within a single step.

**How:** To require all group members’ approval, select **Require unanimous approval** when configuring the approval step.

When the approval step runs, the submission’s orchestration run creates an approval work item for each group member and sends personalized email notifications.

The Work Guide shows individual approval work items for each approver. Admins can view the parent work item that tracks overall progress for the approval step.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note You can’t reassign approval work items from steps that require unanimous approval.

If a member rejects their work item, the submission’s orchestration run changes pending child work item statuses from Assigned to Withdrawn. The approval step is then rejected.