---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd68c3ef6f81001e1c424d21499315a61160d87cd70935a63c744d781180ab9d
title: Configure Send Notification Decision Outcomes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_send_notification_decision.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_send_notification_decision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20650847e8361f39cd7969c6cb6cef50b27494d97cfce69bf317bdccb07d6980
description: Define which notification and email go out for each quote or approval status. For example, alerting an approver when a quote is submitted for unlock, or notifying the quote owner when their quote locks, gets approved, or gets rejected. Each outcome matches a specific status combination and sends the corresponding custom notification, email, and app alert to the right recipient.
products:
  - Life Sciences
release: "264"
---
# Configure Send Notification Decision Outcomes

Define which notification and email go out for each quote or approval status. For example, alerting an approver when a quote is submitted for unlock, or notifying the quote owner when their quote locks, gets approved, or gets rejected. Each outcome matches a specific status combination and sends the corresponding custom notification, email, and app alert to the right recipient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199900e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199900e66 ">To configure Send Notification decision outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199900e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you start: Complete steps 1–8 of [Configure Lock Notification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_lock_notification_flow.htm&release=264.0.0&type=5 "Build the auto-launched flow that sends approval notifications to approvers and submitters based on a quote's status and approval decision. Reference this flow as a background step in your approval process—for example, to notify a manager when a quote needs approval, or to notify a field rep when their quote locks or unlocks.").

For each outcome your approval process needs, configure these actions in order. Use the values in [Outcome-Specific Values](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_notification_outcome_values.htm&release=264.0.0&type=5 "Use these outcome-specific values when you configure the notification title, body, email subject, and app alert template for each Send Notification decision outcome in your auto-launched notification flow.") for each outcome's notification title, body, email subject, and app alert template.

1. If the outcome changes the quote's status, add an Update Records element.
    
    Set Field to `Id = {!getQuotes.Id}`, and set Status to the new value.
2. To notify a recipient on the web, add an Action element for Custom Notification with these settings.
    
    - Custom Notification Type ID: `{!get_custom_Notification.Id}`
    - Recipient IDs
    - Target ID: `{!getQuotes.Id}`
    - Notification Title and Body using the values in the reference table.
3. To notify a recipient by email, add an Action element with these settings.
    
    - Recipient Addresses
    - Sender Type: Org-Wide Email Address
    - Sender Email Address
    - Subject and Body using the values in the reference table.
4. To notify a recipient on a mobile device, add a Create Records element for App Alert with these settings.
    
    - Object: App Alert
    - DisplayContextName: Quote
    - DisplayContextType: Object
    - Type: Notification
    - EffectiveDate: `{!$Flow.CurrentDateTime}`
    - AdditionalMessage (template variable) and Subject. See [Outcome-Specific Values](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_notification_outcome_values.htm&release=264.0.0&type=5 "Use these outcome-specific values when you configure the notification title, body, email subject, and app alert template for each Send Notification decision outcome in your auto-launched notification flow.").
5. Repeat steps 2–4 for each recipient the outcome notifies.
    
    Outcome 4 notifies both the quote owner and the approver — configure both sets of actions.
6. Save and activate the flow.