---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5660589d88c541dd8a6d9271fd99520a7e53490479fc6c10b360b6237d5453a
title: Outcome-Specific Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_notification_outcome_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_notification_outcome_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e143f176138f055480d060dc83cba1e161e4c1fc4c21573f4a9935704d96698
description: Use these outcome-specific values when you configure the notification title, body, email subject, and app alert template for each Send Notification decision outcome in your auto-launched notification flow.
products:
  - Life Sciences
release: "264"
---
# Outcome-Specific Values

Use these outcome-specific values when you configure the notification title, body, email subject, and app alert template for each Send Notification decision outcome in your auto-launched notification flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Make sure you enter a valid JSON string for variables for iPads to process the string.

     
| Outcome | Recipient | Status update | Web notification body | Email subject | App alert template & subject |
| --- | --- | --- | --- | --- | --- |
| 1\. Quote locked (Submitted) | Owner | (none — already Submitted) | "The Submitted quote {!getQuotes.Name} is locked. To unlock it, click Request for Unlock." | "Quote is locked" | {!OwnerAppAlertOnQuoteLock} — "Hi {!getQuotes.Owner:User.LastName}, quote is locked" |
| 2\. Unlock request approved | Owner | Draft | "Your quote {!getQuotes.Name} has been approved by {!getQuotes.Owner:User.Manager.FirstName} {!getQuotes.Owner:User.Manager.LastName}. Approver note: {!QuoteApprovedorRejectedReason}" | "Quote {!getQuotes.Name} approved" | {!OwnerAppAlertOnQuoteApproved} — "Hi {!getQuotes.Owner:User.LastName}, quote is unlocked" |
| 3\. Unlock request rejected | Owner | Rejected | "Your quote {!getQuotes.Name} has been rejected by {!getQuotes.Owner:User.Manager.FirstName} {!getQuotes.Owner:User.Manager.LastName}. Comments: {!QuoteApprovedorRejectedReason}. Review the feedback and resubmit the quote if needed." | "Quote {!getQuotes.Name} rejected" | {!OwnerAppAlertOnQuoteRejected} — "Quote is rejected" |
| 4\. Unlock request pending approval | Owner | (none — still Request for Unlock) | "You submitted a quote {!getQuotes.Name} for approval. It's pending with {!getQuotes.Owner:User.Manager.FirstName} {!getQuotes.Owner:User.Manager.LastName}." | "Quote {!getQuotes.Name} submitted for approval" | {!OwnerAppAlertOnApprovalSubmission} — "Quote is submitted for unlock" |
| 4\. Unlock request pending approval | Approver | (none) | "You have an approval request for quote {!getQuotes.Name}. Open the record and approve or reject it from the Work Guide." | "Approval needed: Quote {!getQuotes.Name}" | {!ApproverAppAlertOnApprovalRequest} — "Quote {!getQuotes.Name} needs your approval" |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Recipient IDs by row: For "Owner" rows, use `{!ownersToReceiveNotifications}` (web) and `{!ownersEmails}` (email). For "Approver" rows, use `{!approversToReceiveNotifications}` (web) and `{!approverEmailAddresses}` (email).