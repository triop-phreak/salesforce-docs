---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52bf3d34c27ed8fe8c97b060419453837da5d8433c8d903ab25e154fddefa24a
title: Resume a Failed or Suspended Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_resume_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_resume_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c251d16cd14f8e81e9133b1494660605bd4b53334f7822b9c1cdeb18613c50
description: Resume a failed or suspended approval submission from the Approval Submissions list view or from the approval submission record. You have 14 days to resume a failed approval submission, but only if the error occurred in a flow called by a step. Otherwise, you can’t resume the failed approval submission.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Resume a Failed or Suspended Approval Submission

Resume a failed or suspended approval submission from the Approval Submissions list view or from the approval submission record. You have 14 days to resume a failed approval submission, but only if the error occurred in a flow called by a step. Otherwise, you can’t resume the failed approval submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d263589e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d263589e61 ">To resume a failed or suspended approval submission:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d263589e61 ">Approval Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d263589e61 ">To view the Manage All Pending Approval Submissions tile in the Approvals
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d263589e61 ">Approval Admin</td>

          </tr>
        </tbody>
      </table>

If the error is anywhere other than in a flow called by a step, you can’t resume the approval submission. If a flow called by a step caused the error, fix the flow. Then save it as a new version, activate it, and resume the approval submission. Resuming restarts the failed step with the new version of the flow.

You can also resume a suspended approval submission. The orchestration run continues from where it stopped. Started and completed steps aren’t run again. Steps that haven’t started run the active version of their flows.

#### See Also

- [Suspend an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_suspend_approval_submission.htm&release=264.0.0&type=5 "Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.")
- [Debug an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug.htm&release=264.0.0&type=5 "You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.")
- [Debug a Failed, In-Progress, or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_approval_submission.htm&release=264.0.0&type=5 "Gain insight into the orchestration run associated with a failed, in-progress, or suspended approval submission. You can debug a failed approval submission only within 14 days of the failure.")

## Open the Approvals App

Use the Approvals app to resume an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. On the Home tab, select **Manage All Pending Approval Submissions**.
4. To see failed and suspended approval submissions, from the dropdown list, select **All Approval Submissions**.

## Open the Approval Submissions List View

Use the Approval Submissions list view to resume an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approval, and then select **Approval Submissions**.
3. To see failed and suspended approval submissions, from the dropdown list, select **All Approval Submissions**.

## Resume from the List View

Resume a failed or suspended approval submission from the list view.

1. On the All Approval Submissions list view, from the actions menu for the relevant failed or suspended approval submission, select **Resume**.
2. On the confirmation window, click **Resume**.
    
    A banner tells you whether the action succeeded or failed.

## Resume from the Approval Submission Record

Open the approval submission record, and resume a failed or suspended approval submission.

1. From the Approval Submissions list view, click the link to the failed or suspended approval submission in the Approval Submission Name column.
2. Resume the approval submission.
    - For a failed approval submission, click the dropdown arrow next to Delete, and select **Resume**.
    - For a suspended approval submission, click the dropdown arrow next to Recall, and select **Resume**.
3. On the confirmation window, click **Resume**.
    
    A banner tells you whether the action succeeded or failed.