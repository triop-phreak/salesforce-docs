---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bf5ed1a980e67f5c5eb8cf8dfe37061c25cf19b6f31a8fe64f8fcf6c934bc52
title: Show Appointments as Events on Salesforce or External Calendars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_event_mgmt_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_event_mgmt_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3749da2ca08f16ff651d67898d414fb2b8ca0323ed1535ba2a0dad4d60d2890a
description: When you enable the Event Management setting, Salesforce Scheduler writes service resources’ appointments as events on their Salesforce calendar. To write events from Salesforce calendar to external calendars, use a calendar sync tool such as Einstein Activity Capture. If a calendar sync tool doesn’t work for you, enable the Publish Appointments as Platform Events setting to trigger platform events when appointments are created, modified, or deleted in Salesforce Scheduler. Then, subscribe to the new AppointmentSchedulingEvent platform event and use an API to write the platform events to an external calendar.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Show Appointments as Events on Salesforce or External Calendars

When you enable the Event Management setting, Salesforce Scheduler writes service resources’ appointments as events on their Salesforce calendar. To write events from Salesforce calendar to external calendars, use a calendar sync tool such as Einstein Activity Capture. If a calendar sync tool doesn’t work for you, enable the Publish Appointments as Platform Events setting to trigger platform events when appointments are created, modified, or deleted in Salesforce Scheduler. Then, subscribe to the new AppointmentSchedulingEvent platform event and use an API to write the platform events to an external calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Considerations to Write Appointments to Salesforce Calendar](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_to_write_appointments_to_salesforce_calendar.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind before you enable the Event Management setting to write Salesforce Scheduler appointments to Salesforce calendar.
- **[Write Salesforce Scheduler Appointments to Salesforce Calendar](https://help.salesforce.com/s/articleView?id=platform.ls_enable_event_mgmt.htm&release=264.0.0&type=5)**  
    Use the Event Management setting to write appointments to Salesforce calendar. Service resources see their scheduled appointments as events on their Salesforce calendar. When you add the Service Appointment field to the Event page layout, the event details page shows a link to the corresponding service appointment in Salesforce Scheduler. Service resources can use the link to open the service appointment directly from the event on their Salesforce calendar. The Assigned Resources related list on the service appointment page also shows a link back to the event on the Salesforce calendar.
- **[Write Salesforce Scheduler Appointments to External Calendars](https://help.salesforce.com/s/articleView?id=platform.ls_ext_cal_update.htm&release=264.0.0&type=5)**  
    Enable the Publish Appointments as Platform Events setting, subscribe to the AppointmentSchedulingEvent platform event, and then use APIs to write appointments to external calendars.
- **[Connect Your Salesforce Calendar with External Calendars](https://help.salesforce.com/s/articleView?id=platform.ls_connect_calendars.htm&release=264.0.0&type=5)**  
    Use Einstein Activity Capture app to connect Salesforce calendar with an external calendar, such as Microsoft® Outlook® or Google Calendar™. If you use Einstein Activity Capture, tell your users which calendar to use to edit events based on the sync direction you set.

#### See Also

- [_Unofficial SF_: Salesforce Scheduler with Einstein Activity Capture](https://unofficialsf.com/salesforce-scheduler-with-einstein-activity-capture/)