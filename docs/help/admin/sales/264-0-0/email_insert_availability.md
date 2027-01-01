---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70281404c56f7ec8c6e822ccdc84fe23603cc8b853d59a6f0961c2493adea09d
title: Considerations for Insert Availability in Lightning Experience Desktop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_insert_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_insert_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8928fc291a97989e283ed5cf6838424d35beab3ac1671710927c8cfcff11184
description: Be aware of these considerations for using Insert Availability in Lightning Experience desktop.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Insert Availability in Lightning Experience Desktop

Be aware of these considerations for using Insert Availability in Lightning Experience desktop.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and included in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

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

#### See Also

- [Considerations for Scheduling Events with Insert Availability in the Outlook and Gmail Integrations with Inbox](https://help.salesforce.com/s/articleView?id=sales.email_int_availability_considerations.htm&release=264.0.0&type=5 "To avoid back-and-forth emails when scheduling events, insert open time slots from your calendar directly in an email. Recipients can select which time works best, and the event is automatically scheduled. Review the considerations about inserting availability.")