---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134d8cf4afda526959ef36bcdb40d6ce39a0abb69223c9e0afc070e9db8aa903
title: Considerations for Scheduling Events with Insert Availability in the Outlook and Gmail Integrations with Inbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_availability_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_availability_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adb53f38a1aefb226992dd504e99e2d12c8750000f1216a3689444d9eefb8a29
description: To avoid back-and-forth emails when scheduling events, insert open time slots from your calendar directly in an email. Recipients can select which time works best, and the event is automatically scheduled. Review the considerations about inserting availability.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Scheduling Events with Insert Availability in the Outlook and Gmail Integrations with Inbox

To avoid back-and-forth emails when scheduling events, insert open time slots from your calendar directly in an email. Recipients can select which time works best, and the event is automatically scheduled. Review the considerations about inserting availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

To access the availability features when composing an email in the Outlook or Gmail integrations with Inbox, select an option in the Availability section of the email application pane.

![Compose tab with the Availability feature highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/email_integrations/email_int_user_availability.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you also send emails from Lightning Experience desktop, you can use this feature from the Lightning Experience email composer.

- Let recipients select any available time on your calendar by inserting a scheduling link.
    - Each link is unique, created when you insert it.
    - You can’t copy a link and use it elsewhere.
    - Scheduling links aren’t supported in automatic email signatures.
    - Links are valid for 90 days.
- When selecting available times, the event owner’s calendar is the primary calendar from their connected email account. Events from the connected account’s primary calendar, not from the Salesforce calendar or other additional calendars, are reflected on the calendar grid when selecting available times.
- The suggested times that the recipient sees update as the event owner’s availability changes. The available times are based only on the event owner's availability. The options available in the email don't live update as other attendees calendars become booked.
- A user’s availability is set to 9 AM–5 PM. To change their availability, go to personal settings, find Meeting Settings, and make any changes.
- The default time zone is based on the Salesforce user's time zone, not their computer's time zone.
- If there are multiple attendees, the event time is set when the first recipient selects a free time slot. The invite is then populated on all attendees’ calendars.
- If a coworker has shared their calendar with you, you can view their calendar to schedule around their availability. Your coworker doesn’t need an Inbox license to share their calendar.
- If a coworker has given you write permissions to their calendar, you can use Insert Availability to schedule meetings on their behalf. Select a different meeting owner in the Insert Availability window. In Outlook, to be available as a meeting owner, the owner of the shared calendar must also be an attendee on the invitation.
- Make sure that recipients are using up-to-date email clients and browsers. If the recipient's email client or browser doesn’t support TLS 1.2, they receive an error message when they select an available time in the email.
- The attendee calendar doesn’t recognize Google Calendar Out of Office events.
- If Zoom video integration is enabled, connect your Zoom account and select to have a Zoom meeting link automatically added to the generated event invitation.

If you’re using the Availability feature from the Gmail integration with Inbox, a Google Meet link is created by default when the event invitation is generated. If Zoom is your chosen virtual conferencing solution, be sure to select to include a Zoom link instead. If you use a different virtual conferencing solution, manually generate the meeting link using that solution’s tools and add it after the event invitation is generated.

#### See Also

- [Do More While Composing Emails in Outlook and Gmail](https://help.salesforce.com/s/articleView?id=sales.email_int_user_inbox.htm&release=264.0.0&type=5 "If your Salesforce admin has enabled Inbox, you’ve one or more productivity tools available while composing emails. Your Salesforce admin determines which tools are available in your integration.")
- [Considerations for Insert Availability in Lightning Experience Desktop](https://help.salesforce.com/s/articleView?id=sales.email_insert_availability.htm&release=264.0.0&type=5 "Be aware of these considerations for using Insert Availability in Lightning Experience desktop.")
- [Zoom Integration](https://help.salesforce.com/s/articleView?id=sales.video_zoom_parent.htm&release=264.0.0&type=5 "Enable Zoom integration so reps can take advantage of automatic link creation in Salesforce Inbox and use Zoom as a video source in Einstein Conversation Insights. When Zoom integration is on, Zoom records meetings and makes them available to Salesforce.")