---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30097904c2e53a80904cbf2080225b8093f4c05e73cf5626b25ec76326a7d13f
title: Manage Approval Submissions and Approval Work Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10b01ef07f572b53c14e50aeb8bd85420adfb5197258d9c1f0e29a02d9e60e70
description: Manage approval submissions and approval work items with list views. Recall, cancel, or suspend an in-progress approval submission. Resume a suspended or failed approval submission. Reassign approval work items that have been assigned but not completed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Approval Submissions and Approval Work Items

Manage approval submissions and approval work items with list views. Recall, cancel, or suspend an in-progress approval submission. Resume a suspended or failed approval submission. Reassign approval work items that have been assigned but not completed.

- **[View All Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_work_items.htm&release=264.0.0&type=5)**  
    Use approval work item list views to see details about approval work items. Use the quick menu to approve or reject an approval work item without running the associated screen flow.
- **[View Approval Work Items on a Record](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_work_items_on_record.htm&release=264.0.0&type=5)**  
    Assigned approval work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.
- **[View Approval Submissions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_approval_submissions.htm&release=264.0.0&type=5)**  
    Use approval submissions list views to see lists of and details about approval submissions.
- **[Reassign an Approval Work Item](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_reassign_work_item.htm&release=264.0.0&type=5)**  
    Reassign an assigned approval work item to a different user, group, or queue. You can reassign an assigned work item for an approval orchestration that’s still in progress.
- **[Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5)**  
    By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups.
- **[Control Approver Emails for a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_approver_emails_for_specific_approval_orchestration.htm&release=264.0.0&type=5)**  
    To stop sending email notifications to approvers and their delegates for approval submissions based on a specific flow approval process, use the advanced setting Don’t send approver notifications.
- **[Control Email Completion of Flow Approval Processes Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_responses_to_approval_work_items.htm&release=264.0.0&type=5)**  
    By default, assigned approvers and their delegates receive email notifications when an approval work item is created or reassigned. When approvers and their delegates receive email notifications, you can make it possible for them to complete approval work items associated with Flow Approval Processes approval submissions by replying to their email notifications.
- **[Suspend an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_suspend_approval_submission.htm&release=264.0.0&type=5)**  
    Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.
- **[Resume a Failed or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_resume_approval_submission.htm&release=264.0.0&type=5)**  
    Resume a failed or suspended approval submission from the Approval Submissions list view or from the approval submission record. You have 14 days to resume a failed approval submission, but only if the error occurred in a flow called by a step. Otherwise, you can’t resume the failed approval submission.
- **[Recall an In-Progress Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_recall_inprogress_approval_submission.htm&release=264.0.0&type=5)**  
    Recall an approval submission from the Approval Submissions list view. You can recall only in-progress approval submissions.
- **[Cancel an In-Progress Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_cancel_inprogress_approval_submission.htm&release=264.0.0&type=5)**  
    Cancel an approval submission from the Approval Submissions list view. You can cancel only in-progress approval submissions.
- **[Delete Approval Submission Records](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_delete_approval_submission_record.htm&release=264.0.0&type=5)**  
    Delete approval submission records to fulfill GDPR and other data deletion requests. When you delete a parent record, Salesforce cancels related in-progress approval submissions at 3:00 AM in the time zone of your org's instance. You can then manually delete the related approval submission records. Deleting approval submission records also deletes their child records.
- **[View Flow Approval Process Dependencies in the Approvals App](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_usage.htm&release=264.0.0&type=5)**  
    Flow approval processes rely on flows to run steps and evaluate complex conditions. Flows can also use an Action element to call a flow approval process. To understand the relationships between a flow approval process and the flows that it call and that call it, view the Usage tab of the Orchestration Version page or the Orchestration page in the Approvals Lightning app.