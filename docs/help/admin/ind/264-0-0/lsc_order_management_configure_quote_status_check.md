---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04d941f439efea2a7f570e841a0bd0350b34cfc4a0b4618bebdef46f70c062c8
title: Configure Quote Status Check Decision Outcome
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_quote_status_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_status_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97132ac9d93d895f1c2c9ec46f47969674ad90417dce2812c799d93185566cea
description: For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.
products:
  - Life Sciences
release: "264"
---
# Configure Quote Status Check Decision Outcome

For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107614e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107614e66 ">To configure the quote status check decision outcome:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107614e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Define what happens along each path of the quote status decision you created in [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome."). Configure the actions for each outcome. For example, routing the quote to the approver when the status is Request for Unlock, or notifying stakeholders when the status is Submitted. These outcome-specific actions determine how the flow responds to each quote status before updating stakeholders and finalizing the approval routing.

Before you start: Complete steps 1–5 of [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.").

1. For Outcome 1, configure a stage to send the quote for manager approval.
    1. Add Step 1 as the approval step with these settings.
        
        - Label: Pending for Manager Approval for Unlock
        - When to Start: When the stage starts
        - When to Complete: When the assigned user has completed the action
        - Action Type: Approvals Workflow: Evaluate Approval Requests
        - Approver Type: Resource
        - Resource: `{!approver}`
        - Record ID: `Triggering Quote > Quote ID {!$Record.Id}`
        - Lock Record: No
        - Allow Approver Edit: No
    2. Add Step 2 as a background step for sending notifications with these settings.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Before you start configuring this step, make sure you create an auto-launched flow for sending notifications. See [Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5 "Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.").
        
        - Label: Send Notifications
        - When to Start: When the stage starts
        - Action: Select the flow created for sending quote notifications
        - QuoteId: `Triggering Quote > Quote ID {!$Record.Id}`
        - Run As: Automated Process User
    3. Add a decision to check whether submitted approval requests are approved or rejected.
        
        - Label: Quote Approved or Rejected for Unlock?
    4. Configure the outcomes. See [Configure Quote Approval Decision Outcomes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_approval_decision.htm&release=264.0.0&type=5 "Define what happens after a manager approves or rejects an unlock request. Approving the request unlocks the quote and returns its status to Draft, so your field reps can edit and resubmit. Rejecting the request changes the status to Rejected and keeps the quote locked. Either way, the flow notifies the field rep of the outcome.").
2. For Outcome 2, configure a stage for sending notifications when a quote is locked with these settings.
    
    - Label: Send Notifications When Quote is Locked
    - When to Start: When the stage starts
    - When to Complete: When the assigned user has completed the action
    - Action: Select the flow that you created for sending quote notifications. See [Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5 "Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.").
    - QuoteId: `Triggering Quote > Quote ID {!$Record.Id}`
    - Run As: Automated Process User