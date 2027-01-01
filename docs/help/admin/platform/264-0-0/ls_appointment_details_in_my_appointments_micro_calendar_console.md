---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe624a65cfd3eb4d69c2604830dcf5203a674c7a1592cd69331ed306eb20aff
title: Appointment Details Shown in the My Appointments Micro Calendar Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_appointment_details_in_my_appointments_micro_calendar_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_appointment_details_in_my_appointments_micro_calendar_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b16148a60a80add9661db851f106f8eed957ccfdbe9ceb83a0468361a1bce497
description: The My Appointments micro calendar console shows upcoming and past appointments. The console makes getting into an appointment easy by showing basic appointment details, such as account information, appointment topic, and appointment type. The console shows the service appointments in the time zone of the logged-in service resource.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Appointment Details Shown in the My Appointments Micro Calendar Console

The My Appointments micro calendar console shows upcoming and past appointments. The console makes getting into an appointment easy by showing basic appointment details, such as account information, appointment topic, and appointment type. The console shows the service appointments in the time zone of the logged-in service resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Appointment Details in the My Appointment Micro Calendar Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_appnt_details_in_my_appnts_console.jpg)

- The Upcoming tab (1) shows service appointments whose:
    - Scheduled start time is within the next 24 hours.
    - Scheduled end time is equal to or after the current time.
    - Status is Checked In, In Progress, Scheduled, Dispatched, or None.
- The Past tab (2) shows service appointments whose:
    - Scheduled start time is equal to or after the current time.
    - Scheduled end time is within the last 24 hours.
    - Status is Checked In, In Progress, Scheduled, Dispatched, or None and the scheduled end time is within the past one hour.
    - Status is Completed.
- The name and the link of the related record (3). This table lists the text and the related record link based on the record that an appointment is booked for.
    
      
    | Appointment Booked For | Text | Record Link |
    | --- | --- | --- |
    | Account | Account Name | Account |
    | Opportunity or Case with an Account | Account Name | Opportunity or Case |
    | Case without an Account | Case Number | Case |
    | Lead | Lead | Lead |
- Appointment topic (work type group) (4).
- Appointment date and start time (5).
- Appointment type or engagement channel (6) based on whether the Engagement Channels setting is enabled.
- Button to start or join video calls (7). Shows service resources the option to start video calls and customers the option to join video calls.