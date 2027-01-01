---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2fcc0bfda5a98d17b801477c2191b6a53e5d2b27f77da8f1b0a2829f5c653e3
title: Configure Lock Notification Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_lock_notification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: debad8b29910117a444aa27404319445e8539de8974f54b0d4151d29a0eaf778
description: Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.
products:
  - Life Sciences
release: "264"
---
# Configure Lock Notification Flow

Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.

### Required Editions

Before you start: Complete [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.") through the step where it links to this task. Both [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.") and [Configure Quote Status Check Decision Outcome](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_quote_status_check.htm&release=264.0.0&type=5 "For each outcome in the quote status decision, configure the stage, steps, and actions that determine how the approval flow routes an unlock request or notifies stakeholders when a quote is locked.") call this flow as a background step.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248925e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248925e62 ">To configure the lock notification flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248925e62 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a custom notification.
    1. From Setup, in the Quick Find box, find and select **Custom Notifications**.
    2. Click **New**.
    3. Enter a name.
        
        For example, Notification\_when\_Quote\_is\_locked\_and\_Unlocked.
    4. Select **Desktop and Mobile** as the supported channels.
    5. Save your changes.
2. Configure the organization-wide email address.
    1. From Setup, in the Quick Find box, find and select **Organization-Wide Addresses**.
    2. Click **Add**.
    3. Add the email ID.
    4. Save your changes.
        
        Make sure that you verify the address using the email in the email ID.
3. Configure the auto launched flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **New**.
    3. Select **Auto Launch Flow**, and then click **Create**.
    4. Create these variables to pass values from the approval flow.
        
        - QuoteId: Stores the ID of the quote from the approval flow. See [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.").
        - QuoteApprovedorRejectedReason: Captures the reason that the approver gave during the approval process. Use the reason from the approval flow. See [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.").
        - ApprovalDecision: Holds the decision—approved or rejected. See [Configure an Approval Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_approval_flow.htm&release=264.0.0&type=5 "Create a record-triggered flow approval process that manages the unlock request lifecycle: routing requests to the quote owner's manager for approval, notifying stakeholders at each stage, and updating the quote status based on the outcome.").
        - approverEmailAddresses: Holds the approver's email address for sending notifications.
        - approversToReceiveNotifications: Holds the user IDs of users who receive the custom notification on the web.
        - ownersToReceiveNotifications: Holds the user IDs of users who receive the custom notification on the web. For example, quote owners.
        - ownersEmails: Holds the owner's email address for sending email notifications.
        - ApproverAppAlertOnApprovalRequest: Holds the template message sent to the approver when a quote is submitted as an approval request for unlock.
        - OwnerAppAlertOnApprovalSubmission: Holds the template message sent to the owner when a quote is submitted as an approval request for unlock.
        - OwnerAppAlertOnQuoteApproved: Holds the template message sent to the owner when the approver approves a quote submitted for unlock.
        - OwnerAppAlertOnQuoteLock: Holds the template message sent to the owner when a quote is locked.
        - OwnerAppAlertOnQuoteRejected: Holds the template message sent to the owner when the approver rejects a quote submitted for unlock.
    5. Add a **Get Records** element to fetch quote records.
    6. Add a **Get Records** element to fetch custom notification records.
    7. To send email and custom notifications to the email addresses of quote owners and approvers, add an **Assignment** variable that stores the email addresses. Configure these variables: ownersEmails, approverEmailAddresses, ownersToReceiveNotifications, approversToReceiveNotifications.
    8. Add the decision element for sending the notifications and updating the records based on the status of the quote. Route notification based on Quote or Approval Status.
    9. Configure the outcomes for the decision.
        
        See [Configure Send Notification Decision Outcomes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_send_notification_decision.htm&release=264.0.0&type=5 "Define which notification and email go out for each quote or approval status. For example, alerting an approver when a quote is submitted for unlock, or notifying the quote owner when their quote locks, gets approved, or gets rejected. Each outcome matches a specific status combination and sends the corresponding custom notification, email, and app alert to the right recipient.").
    10. Save and activate the flow.

- **[Configure Send Notification Decision Outcomes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_send_notification_decision.htm&release=264.0.0&type=5)**  
    Define which notification and email go out for each quote or approval status. For example, alerting an approver when a quote is submitted for unlock, or notifying the quote owner when their quote locks, gets approved, or gets rejected. Each outcome matches a specific status combination and sends the corresponding custom notification, email, and app alert to the right recipient.
- **[Outcome-Specific Values](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_notification_outcome_values.htm&release=264.0.0&type=5)**  
    Use these outcome-specific values when you configure the notification title, body, email subject, and app alert template for each Send Notification decision outcome in your auto-launched notification flow.