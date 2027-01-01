---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2db1738cc20762659d610bd0063ea7930cbfc57cca6ecbf1e231c225d9c0167
title: Debug an Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_troubleshoot_debug.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2579f8f5433c98d811be192edd085a2fe762c225dc0dc2b4d22473a864f1a8d3
description: You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Debug an Approval Submission

You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## How Does Debugging Work for an Approval Submission?

A flow approval process is the design-time automation that you build in Flow Builder. When a user submits a record by using a flow approval process, the system creates an approval submission. Each approval submission has an associated orchestration run, which is the run-time process for that submission.

When you select Debug on a failed, in-progress, or suspended approval submission, Flow Builder opens the underlying flow approval process on the canvas. You can debug a failed approval submission only within 14 days of the failure. The title bar shows the flow approval process version and the run context, such as Runs as System. It also shows when the approval submission started and its status. The Debug pane on the left shows the details of the orchestration run. These details include its stages, steps, decisions, and events, such as pause, suspend, resume, or error.

The Debug pane doesn’t show milestones. To see them, view the orchestration run log items. For more information, see [View Approval Submissions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_approval_submissions.htm&release=264.0.0&type=5 "Use approval submissions list views to see lists of and details about approval submissions.").

## Debug a Failed Approval Submission

For a failed approval submission, the error email includes a link to the run details in Flow Builder if the flow approval process is activated. For more information, see [Emails About Flow Approval Process Errors](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_email.htm&release=264.0.0&type=5 "When an approval submission's orchestration run fails, Salesforce sends an error email. The email is sent to either the admin who last modified the associated flow approval process or the Apex exception email recipients.").

If the problem is in a screen, evaluation, or background flow that the flow approval process references, fix the flow first. Save the flow as a new version, and activate it. Then you can resume the failed approval submission within 14 days of the failure. Resuming restarts the failed step, which runs the newly activated version of the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

If you fix a screen flow for an approval step, an approver can also respond by email or from the Approval Work Items list view. In both of those cases, the approval submission doesn’t run the screen flow called by the approval step.

If the problem is in the flow approval process itself, you can fix it and save the change as a new version. That new version doesn’t affect the approval submission associated with the flow approval process you’re viewing. Activating it affects only future approval submissions.

If you can’t resume a failed approval submission, it stays failed. If you fixed the flow approval process, the user submits the record again, which creates an approval submission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note When an approval submission fails, it doesn’t necessarily roll back record additions, changes, or deletions that were made before it failed. As a result, we recommend that you design and debug your flow approval processes in a sandbox environment before deploying them to production. For more information, see [Debug a Flow Approval Process and Keep Data Changes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_default_mode.htm&release=264.0.0&type=5 "Test and troubleshoot your flow approval process with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You're the assigned user for all approval steps without defined mock output that meet their entry conditions.") and [Debug a Flow Approval Process Without Changing Your Data](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_rollback_mode.htm&release=264.0.0&type=5 "Debug your flow approval process in Flow Builder to ensure that it runs as expected or to determine the cause of unexpected errors. Use rollback mode to debug your flow approval process without making changes to your Salesforce data.").

## Debug an In-Progress Approval Submission

Use Debug to see the specific details of an in-progress orchestration run associated with an approval submission while it continues to run. You can also view the orchestration run log items related to the approval submission. For more information, see [View Approval Submissions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_approval_submissions.htm&release=264.0.0&type=5 "Use approval submissions list views to see lists of and details about approval submissions."). If you suspect the in-progress approval submission has problems, get more controllable results by suspending the approval submission before you debug it.

While debugging, if you find a problem in a flow that the flow approval process references, suspend the approval submission before you fix the flow. Then see Debug a Suspended Approval Submission for how the fix applies.

## Debug a Suspended Approval Submission

Suspend an approval submission if it’s taking longer than expected or if you think something is wrong and you want to investigate before it fails. For example, a previous approval submission failed because of an error in a flow. Suspend the current approval submission before the step that uses the flow starts, and view the debug details. You can also view the orchestration run log items related to the approval submission. For more information, see [View Approval Submissions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_approval_submissions.htm&release=264.0.0&type=5 "Use approval submissions list views to see lists of and details about approval submissions.").

When you suspend an approval submission, all in-progress steps continue to run. Background steps run until they finish. Approval steps with associated approval work items run until they meet their completion requirements. All other progress freezes.

If you find a problem in a screen, evaluation, or background flow that the flow approval process references, fix the flow first. Save the flow as a new version, and activate it. Then resume the approval submission.

The resumed approval submission processes output from steps that completed during its suspension. Then it continues the orchestration run, running fixed flows only for steps that didn’t start before you suspended the approval submission. It doesn’t restart started or completed steps after you resume the submission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

If you fix a screen flow for an approval step, an approver can also respond by email or from the Approval Work Items list view. In both of those cases, the approval submission doesn’t run the screen flow called by the approval step.

- **[Debug a Failed, In-Progress, or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_approval_submission.htm&release=264.0.0&type=5)**  
    Gain insight into the orchestration run associated with a failed, in-progress, or suspended approval submission. You can debug a failed approval submission only within 14 days of the failure.

#### See Also

- [Suspend an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_suspend_approval_submission.htm&release=264.0.0&type=5 "Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.")
- [Resume a Failed or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_resume_approval_submission.htm&release=264.0.0&type=5 "Resume a failed or suspended approval submission from the Approval Submissions list view or from the approval submission record. You have 14 days to resume a failed approval submission, but only if the error occurred in a flow called by a step. Otherwise, you can’t resume the failed approval submission.")