---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3404b9d5b25590f0bd1a2c08d69f6525d54c5913ee0e1b275eb5274f73fca2
title: Considerations for Attending Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_attending_drop_in_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_attending_drop_in_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19dd130f88b6994624240c1b0c030c54612b032c4eba6b93c54ec3aed5d2ac2
description: Here are some things to keep in mind when a service resource decides to attend drop-in appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Attending Drop In Appointments

Here are some things to keep in mind when a service resource decides to attend drop-in appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Salesforce Scheduler notifies all service resources enrolled in a waitlist to accept the drop-in appointment for the participant who’s at the top of the waitlist.
- When a service resource accepts a drop-in appointment request for a participant, the other resources get a notification to select the next participant in the waitlist. The service resource can refresh drop-in appointments to see new appointment requests.
- If the greeter deactivates a waitlist with participants still in the waitlist, Salesforce Scheduler keeps sending notifications to the enrolled service resources to attend to these participants.
- When a service resource accepts a drop-in appointment, Salesforce Scheduler blocks their time based on the estimated duration of the related work type. If the service resource completes the drop-in appointment earlier than the scheduled end time, Salesforce Scheduler unblocks their time. The service resource can then be booked for the next available time slot or accept another drop-in appointment.
    
    For example, John is a retail banker who’s working at the 1 Market St. branch. He doesn’t have any scheduled appointments for the day and wants to help the drop-in customers. At 11:00 AM John accepts a drop-in appointment request of a participant who wants to talk about issuing a new checkbook. The estimated duration for the appointment is 40 minutes. However, John completes the appointment within 20 minutes. Sarah, a customer who regularly interacts with John for her banking needs, wants to schedule an appointment with him on the same day. Because John completed the drop-in appointment earlier, Salesforce Scheduler shows the time slots that are available after 11:20 AM to Sarah when she tries to book an appointment.
- If the Skill and Skill Level Matching setting is enabled for Drop In Appointments, Salesforce Scheduler notifies the enrolled service resources who match the required skill and is available to accept drop-in appointments regardless of the sequence of a participant in the waitlist.
    
    For example, John and Jane are two retail bankers working at the 1 Market St. branch. John specializes in Mergers whereas Jane specializes in notary services. Bruce and Tim are customers who drop in to the branch. Bruce wants to discuss his proposed merger and Tim wants to get some documents notarized. The greeter adds Bruce and Tim to the waitlist that has both John and Jane enrolled. Bruce is the second participant in the waitlist and Tim has the first spot. Because Jane is busy with another customer and John doesn’t have the skills to serve Tim, Salesforce Scheduler notifies John to accept Bruce’s appointment even though Tim is at the top of the list.