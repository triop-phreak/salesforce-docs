---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e5c9eb34365dece25937fed0d79dd54881c4590b7212118672c6e399ce37e7
title: Considerations for Attending Walk-In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_attend_walk_ins_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_attend_walk_ins_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2facb2fcdde895054796e0bee4b52df0adea1f1994d0f21fc8c938ed44af1121
description: Here are some things to keep in mind when a service resource decides to attend walk-in appointments.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Considerations for Attending Walk-In Appointments

Here are some things to keep in mind when a service resource decides to attend walk-in appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Workforce Scheduling notifies all service resources enrolled in a waitlist to accept the walk-in appointment for the participant who’s at the top of the waitlist.
- When a service resource accepts a walk-in appointment request for a participant, the other resources get a notification to select the next participant in the waitlist. The service resource can refresh walk-in appointments to see new appointment requests.
- If the greeter deactivates a waitlist with participants still in the waitlist, Workforce Scheduling keeps sending notifications to the enrolled service resources to attend to these participants.
- When a service resource accepts a walk-in appointment, Workforce Scheduling blocks their time based on the estimated duration of the related work type. If the service resource completes the walk-in appointment earlier than the scheduled end time, Workforce Scheduling unblocks their time. The service resource can then be booked for the next available time slot or accept another walk-in appointment.
    
    For example, John is a retail banker who’s working at the 1 Market St. branch. He doesn’t have any scheduled appointments for the day and wants to help the walk-in customers. At 11:00 AM John accepts a walk-in appointment request of a participant who wants to talk about issuing a new checkbook. The estimated duration for the appointment is 40 minutes. However, John completes the appointment within 20 minutes. Sarah, a customer who regularly interacts with John for her banking needs, wants to schedule an appointment with him on the same day. Because John completed the walk-in appointment earlier, Workforce Scheduling shows the time slots that are available after 11:20 AM to Sarah when she tries to book an appointment.
- If Skills for Walk-In Appointments is enabled, Workforce Scheduling notifies the enrolled service resources who match the required skill and is available to accept walk-in appointments regardless of the sequence of a participant in the waitlist.
    
    For example, John and Jane are two retail bankers working at the 1 Market St. branch. John specializes in mergers whereas Jane specializes in notary services. Bruce and Tim are customers who walk-in to the branch. Bruce wants to discuss his proposed merger and Tim wants to get some documents notarized. The greeter adds Bruce and Tim to the waitlist that has both John and Jane enrolled. Bruce is the second participant in the waitlist and Tim has the first spot. Because Jane is busy with another customer and John doesn’t have the skills to serve Tim, Workforce Scheduling notifies John to accept Bruce’s appointment even though Tim is at the top of the list.