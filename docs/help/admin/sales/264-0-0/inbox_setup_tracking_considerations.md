---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 782dbc8f0b21a16e42da60ad76e4bdc30fb54e5441bffa97c27c10ab464763ed
title: Considerations for Tracking Emails Sent from Salesforce Inbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/inbox_setup_tracking_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.inbox_setup_tracking_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b838af4b6ab82552f977ef3e6da74540e4c3b4fe55699b460f292a9ce1664a7
description: Before you enable email tracking for your sales reps, review the key considerations for how emails are tracked.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Tracking Emails Sent from Salesforce Inbox

Before you enable email tracking for your sales reps, review the key considerations for how emails are tracked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

## General Email Tracking Considerations

- To restrict access to email tracking, from Setup, turn off email tracking in the Salesforce Inbox page.
- The sender’s email and the recipient’s email must allow for images with an email for email tracking to work correctly.
- An email set for tracking is tracked indefinitely.
- Tracking information is gathered in regular, timed cycles. If a recipient opens an email multiple times in one gathering cycle, only the first opening is tracked. If the recipient opens the email again in a different cycle, that opening is tracked as a separate opening.
- Email tracking can work unexpectedly if recipients open tracked emails in Apple Mail on devices running iOS 15, iPadOS 15, macOS Monterey, or watchOS 8.

## Email Tracking Push Notifications

To receive push notifications each time a recipient opens a tracked email, these settings are required.

- The Inbox app setting Tracked Email Was Open notification is on.
- The Smart Tools menu, Email Tracking option is on.

If the Inbox app is open, reps can find notifications about tracked emails in the Feed tab available in the More menu. Push notifications aren’t sent if the rep is in the app. In the Feed, the read count for an email updates each time the recipient opens the email.

## Email Tracking Limitations

- The count for opened emails stops at 101 opens. Additional email opens aren’t reflected in the summary.
- Email open tracking details indicate each time an email was opened, but don't indicate which user in the group opened the email.
- If an email is forwarded or opened from a Sent folder, the tracking information reflects the original opener of the email as the recipient, not the recipient of the forwarded email.
- When sales reps log a tracked email from the Outlook or Gmail integration with Inbox, the email tracking information appears in the activity timeline.
- If the recipient's email client or browser doesn’t support TLS 1.2, the sender doesn’t receive tracking information when the email is opened.
- If you use Inbox with Einstein Activity Capture (EAC), to exclude the same addresses that EAC does, add them manually.

#### See Also

- [Email Considerations for Sales Engagement](https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_email.htm&release=264.0.0&type=5 "Learn about email considerations for setting up Sales Engagement.")
- [_Knowledge Article:_ Salesforce Inbox Email Tracking and Apple Privacy Policy](https://help.salesforce.com/s/articleView?id=000363314&type=1&language=en_US)