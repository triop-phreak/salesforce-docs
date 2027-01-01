---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60f7be1a06d1055b575a8a5dad395f31b782f338e3187e52aa36bff6d021df25
title: Configure an Approval Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_approval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29f90a2c3b392dc9320a3b041b13ea0738520de9676194f11ee9adc365da6f75
description: "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome."
products:
  - Life Sciences
release: "264"
---
# Configure an Approval Flow

Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d222231e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222231e38 ">To configure an approval flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222231e38 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

In this flow, as a background step for the outcome of this flow, add an auto-launched flow for sending notifications to the approver and submitter based on the quote status and approval status. See [Advanced Approvals](https://help.salesforce.com/s/articleView?language=en_US&id=ind.approvals_advanced_approvals.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This flow is a sample implementation for reference only. Customize it to fit your business and performance requirements before using it in production. For example, by reducing the number of notification actions or recipients.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **Record-Triggered Flow Approval Process**, and then click **New Flow**.
3. In the Start node, configure the Flow Trigger with these settings.
    
    - Object: Quote
    - Trigger Event: A record is created or updated
    - For Condition Requirements, select **Formula Evaluates to True**
    - Entry Conditions: `ISCHANGED({!$Record.Status})||ISNEW()`
4. To store approver details, create a resource with these settings.
    
    - Resource Type: Formula
    - API Name: approver
    - Description: Stores the approver details — the quote owner's manager
    - Data Type: Text
    - Formula: `{!$Record.Owner:User.Manager.Username}`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If approver is the manager, then link every user to one manager.
5. To check whether the quote status is Submitted or Request for Approval, add a decision with these outcomes.
    1. For Outcome 1, configure these settings.
        
        - Outcome Label: Is Quote Submitted for Unlock and Approval?
        - Status: `{$Record.Status} = 'Request for Unlock'`
        - Condition Requirements: `All Conditions Are Met (AND)`
    2. For Outcome 2, configure these settings.
        
        - Outcome Label: Is Quote Submitted for Lock?
        - Status: `{$Record.Status} = 'Submitted'`
        - Condition Requirements: `All Conditions Are Met (AND)`
6. Configure the decision outcomes. See [Configure the Quote Status Check Decision Outcome](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_status_check.htm&release=264.0.0&type=5 "For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.") and [Configure Quote Approval Decision Outcomes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_approval_decision.htm&release=264.0.0&type=5 "Define what happens after a manager approves or rejects an unlock request. Approving the request unlocks the quote and returns its status to Draft, so your field reps can edit and resubmit. Rejecting the request changes the status to Rejected and keeps the quote locked. Either way, the flow notifies the field rep of the outcome.").
7. Save and activate the flow.

- **[Configure Quote Status Check Decision Outcome](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_status_check.htm&release=264.0.0&type=5)**  
    For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.
- **[Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5)**  
    Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.
- **[Configure Quote Approval Decision Outcomes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_approval_decision.htm&release=264.0.0&type=5)**  
    Define what happens after a manager approves or rejects an unlock request. Approving the request unlocks the quote and returns its status to Draft, so your field reps can edit and resubmit. Rejecting the request changes the status to Rejected and keeps the quote locked. Either way, the flow notifies the field rep of the outcome.