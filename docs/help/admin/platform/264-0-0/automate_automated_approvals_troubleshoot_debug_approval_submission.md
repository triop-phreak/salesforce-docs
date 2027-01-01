---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c5b34b6bc432bbaea2a6bbc0f021064db416157b80d93378c97d26a6308b33
title: Debug a Failed, In-Progress, or Suspended Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_troubleshoot_debug_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815e772adba3c3d70a0635010d1a66d3765b20cb8136627e7fcf34f86e99e2cf
description: Gain insight into the orchestration run associated with a failed, in-progress, or suspended approval submission. You can debug a failed approval submission only within 14 days of the failure.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Debug a Failed, In-Progress, or Suspended Approval Submission

Gain insight into the orchestration run associated with a failed, in-progress, or suspended approval submission. You can debug a failed approval submission only within 14 days of the failure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d283571e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283571e61 ">To debug an approval submission:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283571e61 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283571e61 ">To view the Manage All Pending Approval Submissions tile in the Approvals
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283571e61 ">Approval Admin</td>

          </tr>
        </tbody>
      </table>

For more information about how debugging works for an approval submission, see [Debug an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug.htm&release=264.0.0&type=5 "You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.").

#### See Also

- [Suspend an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_suspend_approval_submission.htm&release=264.0.0&type=5 "Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.")
- [Resume a Failed or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_resume_approval_submission.htm&release=264.0.0&type=5 "Resume a failed or suspended approval submission from the Approval Submissions list view or from the approval submission record. You have 14 days to resume a failed approval submission, but only if the error occurred in a flow called by a step. Otherwise, you can’t resume the failed approval submission.")

## Debug from the Approvals App

Open the All Approval Submissions list view from the Approvals app, and debug a failed, in-progress, or suspended approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. Select **Manage All Pending Approval Submissions**.
4. From the dropdown list, select **All Approval Submissions**.
5. Find the relevant approval submission, and from its actions menu, select **Debug**.

## Debug from the App Launcher

Open the All Approval Submissions list view from the App Launcher, and debug a failed, in-progress, or suspended approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter Approval Submissions, and select **Approval Submissions**.
3. From the dropdown list, select **All Approval Submissions**.
4. Find the relevant approval submission, and from its actions menu, select **Debug**.

## Debug from the Approval Submission Record

Open the approval submission record, and debug a failed, in-progress, or suspended approval submission.

1. From the Approval Submissions list view, click the link to the failed, in-progress, or suspended approval submission in the Approval Submission Name column.
2. Debug the approval submission.
    - For a failed approval submission, click the dropdown arrow next to Delete, and select **Debug**.
    - For an in-progress or suspended approval submission, click the dropdown arrow next to Recall, and select **Debug**.

## Review the Debug Pane for an Approval Submission

Review the title bar and Run Details tab in the Debug pane for the orchestration run associated with the approval submission.

When you select Debug, Flow Builder opens the flow approval process, and the Debug pane shows the orchestration run associated with the approval submission.

1. In the title bar, review the flow approval process version, run context, start time, and status.
2. On the **Run Details** tab, review the cards for each stage, step, decision, and event in the orchestration run.
3. To see more information about a card, click **Details**. To show the details for all cards, click **Expand All**.
4. To see the element or resource that a card refers to, click the card’s dropdown arrow, and select **View on Canvas**. Not every card has a dropdown arrow.
    
    Flow Builder outlines the element that the card refers to on the canvas.