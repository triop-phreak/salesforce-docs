---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c97ca7b6f9ad7c6a254b5de20e1f5644f4c9c373d783025ab8d3868f1aab3154
title: Reject a Statement Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_reject_statement.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_reject_statement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 285932aa3345116b3ec15342ed7104c6329c837c1ceb2869468a6d26393692bd
description: Stop an approval route and keep the workflow and associated comments. Rejecting a statement requires a comment before you send the statement again.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Reject a Statement Approval

Stop an approval route and keep the workflow and associated comments. Rejecting a statement requires a comment before you send the statement again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79586e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79586e78 ">To reject a statement approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79586e78 ">
              <p>One of these privileges:</p>
              <ul>
                <li>The Company Admin default role</li>

                <li>The Finance default role</li>

                <li>An active team lead assignment for the statement owner's
                  current team</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Rejection stops an in-progress approval route for a statement or a sent document in Salesforce Spiff. The route ends at the rejected step, and the remaining steps in that workflow stay incomplete. Spiff keeps the rejected workflow as history.

You reject a statement with the same access that you use to approve it.

1. Open the statement that is waiting for your approval.
2. From Admin, select **Approvals**.
3. Select the statement period, and then select the rep to open the statement.
4. On the statement, click **Reject**.
5. On the Approvals page, click **Details**, and then from the **Take Action** dropdown, select **Reject**.
    
    The Reject Statement Approval window opens.
6. In **Description**, enter the reason for the rejection.
    
    A rejection requires a comment. Spiff stores the comment on the approval, and everyone assigned to the approval can view it. The rejected workflow and its comments stay in the comment thread after a new workflow starts.
7. To add a supporting file, select the file or drag it to **Supporting documents**.
    
    Spiff accepts PDF, DOC, and PNG files up to 10 MB. Supporting files are optional.
8. Click **Reject**.
    
    Spiff sets the statement status to Rejected and stops the approval route. Spiff notifies the person who sent the approval and the assigned approvers. The rejection comment appears on the approval.

To continue a statement approval after a rejection, send the statement for approval again from the Approvals page. Spiff starts a new workflow and keeps the rejected workflow and its comments in the comment thread. Rejection doesn't void a sent document. Void the document separately, and then send a new document. Comments stay on the rejected document approval and aren't included on the new document.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_example.png)

Example

A finance approver rejects a statement because a closed deal is missing a carry-forward amount. The approver enters that reason in Description, attaches a PDF of the corrected figures, and clicks Reject. The route stops. After the amount is corrected, an admin sends the statement for approval again. The rejection comment remains in the comment thread with the new workflow.