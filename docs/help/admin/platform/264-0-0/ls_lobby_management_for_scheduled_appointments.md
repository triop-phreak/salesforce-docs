---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8fb7b04b2e92e7c78bdbd65f6caf6b37b3a865e168475e3f666fd7cf5b3edf
title: Lobby Management for Scheduled Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_lobby_management_for_scheduled_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_for_scheduled_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fede9e54642ac46216ff9dd08945a55d05e91de8a8a39d0216366a4614abac0
description: Greeters can use lobby management to check in customers, monitor their wait time, or mark them as a no-show. Greeters can also reschedule or reassign an appointment if the assigned service resource is unavailable. Lobby management notifies service resources when their customers are waiting to be attended.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Lobby Management for Scheduled Service Appointments

Greeters can use lobby management to check in customers, monitor their wait time, or mark them as a no-show. Greeters can also reschedule or reassign an appointment if the assigned service resource is unavailable. Lobby management notifies service resources when their customers are waiting to be attended.

Keep these things in mind when you use lobby management for scheduled service appointments.

- You must create the No-show status for the Service Appointment object. Use No-Show as the API name, and then map the No-show status to the Canceled status category.
- Scheduled Service Appointments shows only the appointments that are scheduled with the appointment type that’s specified with the At Branch API name. If you’re using engagement channel types, Scheduled Service Appointments shows the appointments with the engagement channel type that’s defined with the In Person contact point type.
- Salesforce Scheduler refreshes the Scheduled Service Appointments list automatically for the first 2000 licensed users who access the Lobby Management tab. A user who accesses the Lobby Management tab after the first 2000 users must refresh the list of Scheduled Service Appointments manually.
- If a service appointment doesn’t appear in the Scheduled Service Appointments list, make sure that its parent record (for example: Account or Work Order) exists in the org and is shared with the user. Lobby management excludes a service appointment when it can’t resolve the appointment’s relationship to the parent record due to data sampling in sandboxes or record-level security restrictions.

- **[Manage Scheduled Appointments Using Lobby Management](https://help.salesforce.com/s/articleView?id=platform.ls_manage_scheduled_appointments_in_lobby_management.htm&release=264.0.0&type=5)**  
    In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.

#### See Also

- [Engagement Channel Types](https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&release=264.0.0&type=5 "Engagement channel types are mediums, such as Phone, Video, and In Person that service resources use to meet customers. Enable the Schedule Appointments Using Engagement Channels setting so that territory managers and service resources can use the engagement channel types and the channel types' junction objects. Territory managers and service resources can define the availability of resources for the engagement channel types by adding one or more channel types to a shift. Salesforce Scheduler shows service resources and resource time slots based on the channel type that a user selects when creating an appointment.")