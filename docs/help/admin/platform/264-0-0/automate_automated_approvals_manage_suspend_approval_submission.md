---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4b1fabd33e8a2fc360023275994478a0e84502f707ee1257d2c09cd2e4988b2
title: Suspend an Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_suspend_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_suspend_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c4bbb7bd5771a3d60bb031daaa52d80570d527ba2e96abd21f2c344a28cc4a8
description: Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Suspend an Approval Submission

Suspend an approval submission from the Approval Submissions list view or from the approval submission record. You can suspend only in-progress approval submissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351919e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351919e61 ">To suspend an in-progress approval submission:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351919e61 ">Approval Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351919e61 ">To view the Manage All Pending Approval Submissions tile in the Approvals
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351919e61 ">Approval Admin</td>

          </tr>
        </tbody>
      </table>

When you suspend an approval submission, its orchestration run is suspended. In-progress steps continue to run, and approvers can still complete existing approval work items. Steps that haven’t started run only after you resume the approval submission.

#### See Also

- [Debug an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug.htm&release=264.0.0&type=5 "You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.")
- [Debug a Failed, In-Progress, or Suspended Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_approval_submission.htm&release=264.0.0&type=5 "Gain insight into the orchestration run associated with a failed, in-progress, or suspended approval submission. You can debug a failed approval submission only within 14 days of the failure.")

## Open the Approvals App

Use the Approvals app to suspend an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. On the Home tab, select **Manage All Pending Approval Submissions**.
4. To see pending approval submissions, from the dropdown list, select **Pending Approval Submissions**.

## Open the Approval Submissions List View

Use the Approval Submissions list view to suspend an approval submission.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approval, and then select **Approval Submissions**.
3. To see pending approval submissions, from the dropdown list, select **Pending Approval Submissions**.

## Suspend from the List View

Suspend an in-progress approval submission from the list view.

1. On the Pending Approval Submissions list view, from the actions menu for the relevant approval submission, select **Suspend**.
2. On the confirmation window, click **Suspend**.
    
    A banner tells you whether the action succeeded or failed.

## Suspend from the Approval Submission Record

Open the approval submission record, and suspend an in-progress approval submission.

1. From the Approval Submissions list view, click the link to the in-progress approval submission in the Approval Submission Name column.
2. Click the dropdown arrow next to Recall, and select **Suspend**.
3. On the confirmation window, click **Suspend**.
    
    A banner tells you whether the action succeeded or failed.