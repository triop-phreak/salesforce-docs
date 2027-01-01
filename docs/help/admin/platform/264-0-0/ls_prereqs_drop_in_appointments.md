---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff68d7392e404884037c6aac774c619de80bc5fbd1b4e4f442d160a4ec483bf
title: Prerequisites for Using Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_prereqs_drop_in_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_drop_in_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef127cdc17142cf2bc0cbe0ef811fa7229d2f4cfd98525c60c98fbb3c33b5804
description: Before you enable the Drop In Appointments setting, complete these prerequisites.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Prerequisites for Using Drop In Appointments

Before you enable the Drop In Appointments setting, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- For instances that you created before Summer ‘23:
    - Create the Checked In status for the Service Appointment object, and then map the Checked In status to the Checked In status category.
        
        When creating the Checked In status, enter the label as Checked In.
    - Add the Waitlists and Waitlist Management tab by modifying the tab settings. Add these tabs for the profile associated with users who create and manage the waitlists.
- Add the appointment category with the Drop In option to the work types that you want to relate to the waitlists for drop-in appointments.
- To check in a customer to a waitlist, you must also create an appointment category with only the Drop In option selected.
- To give users access to service appointments, provide profiles of users who manage service appointments read access to the Appointment Category object.
- Simplified View
    - To turn on Simplified View, first turn on **Skill and Skill Level Matching**.
    - To turn on or off Simplified View, first remove any active waitlist participants checked into any waitlist in your org. Salesforce recommends turning on this setting during scheduled downtime or outside of business hours.

#### See Also

- [Create an Appointment Status](https://help.salesforce.com/s/articleView?id=platform.ls_create_an_appointment_status.htm&release=264.0.0&type=5 "Create and map custom appointment statuses to appointment categories. You can create multiple appointment statuses with the same status category, but you can’t map multiple status categories to the same appointment status.")
- [Create Work Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_work_types.htm&release=264.0.0&type=5 "Work types are templates that are included in a work type group —appointment topic— and service territory —branch location, saving you time and making standardizing your appointment scheduling easier. You can set parameters such as the default appointment duration, buffers before and after your appointment, and the appointment availability horizon.")
- [View and Edit Tab Settings in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&type=5&language=en_US)