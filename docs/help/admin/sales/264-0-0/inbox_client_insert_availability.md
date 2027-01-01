---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cca720f06e782477017bd411cb483c7d5e1718b506846a86d3a975690d8edb
title: Use Insert Availability to Optimize Meeting Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/inbox_client_insert_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.inbox_client_insert_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416338980488984f297a6613fe4b75a65d5d7ab9ffcd5bfadba52534e4991a56
description: Finally got a response from that prospect you’ve been hunting down for weeks? To avoid back and forth emails when trying to schedule a meeting, use the insert availability feature. Don’t have time to email your availability? Give a teammate calendar access to schedule your meetings.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Use Insert Availability to Optimize Meeting Scheduling

Finally got a response from that prospect you’ve been hunting down for weeks? To avoid back and forth emails when trying to schedule a meeting, use the insert availability feature. Don’t have time to email your availability? Give a teammate calendar access to schedule your meetings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

1. Compose an email and add the recipients.
2. Tap **Smart Tools**, and then select **Availability**.
    
    ![insert availability page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/inbox/inbox_insert_availability.png)
3. Select open times from your calendar or times that are open for all other attendees who have shared their calendars with you.
    
    - When selecting available times, the event owner’s calendar is the primary calendar from their connected email account. Events from the connected account’s primary calendar, not from the Salesforce calendar or additional calendars, are reflected on the calendar grid when selecting available times.
    - You’re able to select any time slot that you’re open even if others aren’t free.
    - If you’re using Inbox features in the Outlook and Gmail integrations, the selected time zone defaults to the time zone set on your computer. However, you can select a different one. The recipient receives the meeting times in the time zone that you select, and the meeting is scheduled in the selected time zone.
    - To show or hide other calendars, select the checkboxes in the **Attendees** list.
    - To see a coworker's availability, add the coworker to the **Attendee** list. To see other Inbox users’ availability, each Inbox user must either share calendar access or be a part of the same Salesforce org.
    - To schedule a meeting on behalf of someone else, change the meeting owner to another person on the meeting. The new meeting owner, who must be a member of your Salesforce org, controls the communications and changes to the invitation. For Microsoft accounts, you need access to a person’s calendar to make them the owner of a meeting.
    - Make sure that recipients are using up-to-date and modern email clients and browsers. If the recipient's email client or browser doesn’t support TLS 1.2, they receive an error message when they select an available time in the email.

After the email is sent, the recipient can click one of your options to immediately book a slot. If your calendar fills up in the meantime, the recipient only sees the times your still available.

#### See Also

- [Edit Your Meeting and Availability Settings](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_my_meeting_availability_settings.htm&type=5&language=en_US)