---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0ef4c0f9d5e6f108ca8d5bba106a0eda0993db093dca230d6eda03e3800640c
title: Configure Quote Approval Decision Outcomes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_quote_approval_decision.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_approval_decision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972abbe8238befeb34f3c474ad02fa82b220aa433710f23393f4b198c7cfb12f
description: Define what happens after a manager approves or rejects an unlock request. Approving the request unlocks the quote and returns its status to Draft, so your field reps can edit and resubmit. Rejecting the request changes the status to Rejected and keeps the quote locked. Either way, the flow notifies the field rep of the outcome.
products:
  - Life Sciences
release: "264"
---
# Configure Quote Approval Decision Outcomes

Define what happens after a manager approves or rejects an unlock request. Approving the request unlocks the quote and returns its status to Draft, so your field reps can edit and resubmit. Rejecting the request changes the status to Rejected and keeps the quote locked. Either way, the flow notifies the field rep of the outcome.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212114e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212114e66 ">To configure quote approval decision outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212114e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you start: Complete [Configure Quote Status Check Decision Outcome](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_status_check.htm&release=264.0.0&type=5 "For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.") up to the point where it links to this task.

1. When an approver approves a quote, configure outcome 1 with these settings.
    
    - Status: `{!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalDecision} = Approve`
    - Condition Requirements: `All Conditions Are Met (AND)`
    
    1. Add a stage **Send Approval Notifications** with a background step configured with these settings.
        
        - Select When to Start the Step: When the stage starts, the step starts
        - Action: Select the flow for sending quote notifications. See [Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5 "Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.").
        - ApprovalDecision input: {`!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalDecision}`
        - QuoteApprovedorRejectedReason input: `{!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalComments}`
        - QuoteId: `Triggering Quote > Quote ID {!$Record.Id}`
        - User type: Select a user who has full access to update a quote. For example, an admin.
2. When an approver rejects a quote, configure outcome 2 with these settings.
    
    - Status: `{!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalDecision} = Reject`
    - Condition Requirements: `All Conditions Are Met (AND)`
    
    1. Add a stage **Send Rejection Notification** with a background step configured with these settings.
        
        - When to Start: When the stage starts
        - Action: Select the flow that you created for sending quote notifications. See [Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5 "Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.").
        - ApprovalDecision input: `{!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalDecision}`
        - QuoteApprovedorRejectedReason input: `{!Pending_for_Manager_Approval_for_Unlock.Outputs.approvalComments}`
        - QuoteId: `Triggering Quote > Quote ID {!$Record.Id}`
        - Run As: Select a user who has full access to update a quote. For example, an admin.
3. Save and activate the flow.