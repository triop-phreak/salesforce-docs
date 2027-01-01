---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28fecea6db00447775f065bcca13d969477dd52eec3845650f0c81dca5f5a27a
title: Delete Approval Submission Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_delete_approval_submission_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_delete_approval_submission_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06832d10d68470d6c17db402dd6f98d818b6efdf35d82a4339a0a17918857751
description: Delete approval submission records to fulfill GDPR and other data deletion requests. When you delete a parent record, Salesforce cancels related in-progress approval submissions at 3:00 AM in the time zone of your org's instance. You can then manually delete the related approval submission records. Deleting approval submission records also deletes their child records.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Delete Approval Submission Records

Delete approval submission records to fulfill GDPR and other data deletion requests. When you delete a parent record, Salesforce cancels related in-progress approval submissions at 3:00 AM in the time zone of your org's instance. You can then manually delete the related approval submission records. Deleting approval submission records also deletes their child records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243003e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243003e63 ">To delete an approval submission:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243003e63 ">
              <p>Approval Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>

        </tbody>
      </table>

You can't delete an in-progress approval submission directly. Cancel it, or delete its parent record to trigger the cancellation job. Whether you cancel the submission manually or the 3:00 AM job cancels it, Salesforce makes these changes:

- Cancels all assigned approval work items, the related orchestration run, the in-progress stage run, and all in-progress step runs.
- Marks all assigned orchestration work items as complete.

After the associated approval submission records are in a terminal state, manually delete them. Deleting an approval submission record also deletes its child records. The orchestration run and all of its related records aren't deleted.

1. Open the Approval Submissions list view.
    - From the Approvals app, select **Manage My Approval Submissions**, and then select the All Approval Submissions list view.
    - From App Launcher, search for and select **Approval Submissions**. Select the All Approval Submissions list view.
2. Delete the approval submission record. You can’t delete an in-progress approval submission.
    
    - From the dropdown for the relevant approval submission, select **Delete**.
    - Click the approval submission name, and then from the approval submission record, click **Delete**.
    
    The approval submission record and its child records are deleted.

#### See Also

- [Approval Submissions and Orchestration Runs](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_approval_submission.htm&release=264.0.0&type=5 "Salesforce creates an approval submission when a record is submitted for approval by using a flow approval process. Each approval submission has an associated orchestration run.")
- [Cancel an In-Progress Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_cancel_inprogress_approval_submission.htm&release=264.0.0&type=5 "Cancel an approval submission from the Approval Submissions list view. You can cancel only in-progress approval submissions.")