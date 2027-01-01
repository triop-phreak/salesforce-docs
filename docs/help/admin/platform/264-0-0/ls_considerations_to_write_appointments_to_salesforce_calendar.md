---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7053feb147d44d8d7998681d76b081a21282c78f62a5cc637985228583930db
title: Considerations to Write Appointments to Salesforce Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_to_write_appointments_to_salesforce_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_to_write_appointments_to_salesforce_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a0cbbea48f6876823cf58ce8cc094cfa961cb79b7b9289d77210ba06238c8f4
description: Here are some things to keep in mind before you enable the Event Management setting to write Salesforce Scheduler appointments to Salesforce calendar.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations to Write Appointments to Salesforce Calendar

Here are some things to keep in mind before you enable the Event Management setting to write Salesforce Scheduler appointments to Salesforce calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- To write Salesforce Scheduler appointments to Salesforce calendar, you need the Customer Community Plus or Partner Community license. This feature isn’t supported with the Customer Community license.
- Salesforce Scheduler creates a Salesforce calendar event for an appointment only when the appointment has a scheduled start time and end time. If you don’t specify the start time and end time for an appointment, Salesforce Scheduler doesn’t create a calendar event.
- To update the start time or end time of an event created by Salesforce Scheduler, always update the appointment in Salesforce Scheduler. Don’t edit the event directly on the Salesforce calendar.
    - When you change the start time, end time, or status field of an appointment, the event corresponding to the appointment is updated.
    - When you cancel an appointment or update an appointment to remove the scheduled start time and end time, the corresponding event is deleted from Salesforce calendar.
- After you enable the Event Management setting, you can also enable the Block Resource Availability and Multiple Service Resource Event settings.
    - When you enable the Block Resource Availability setting, Salesforce Scheduler creates calendar events for the before and after appointment buffers.
    - When you enable the Multiple Service Resource Event setting, Salesforce Scheduler groups individual events and lists all service resources under one event.