---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ec94d91885d700cb391f4d5149e4dd1bfe612a67e453395442b9b18cdf79fa
title: Lobby Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_lobby_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6291eb64c89a03f966cefba7122035c9c9620292d0f0e3b25b20500f7869ac0
description: Use lobby management to manage customers who prefer to visit the branch location—with or without a scheduled appointment. With lobby management, greeters can manage scheduled service appointments and drop-in appointments. They can also view the estimated wait time for appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Lobby Management

Use lobby management to manage customers who prefer to visit the branch location—with or without a scheduled appointment. With lobby management, greeters can manage scheduled service appointments and drop-in appointments. They can also view the estimated wait time for appointments.

- **[Considerations for Using Lobby Management](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_considerations.htm&release=264.0.0&type=5)**  
    Keep these things in mind when you use lobby management.
- **[Roles in Lobby Management](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_roles.htm&release=264.0.0&type=5)**  
    Learn about the roles in lobby management—such as administrators, greeters, and drop-in customers—and what each role can do.
- **[Customize the Lobby Management Page](https://help.salesforce.com/s/articleView?id=platform.ls_customize_lobby_management_page.htm&release=264.0.0&type=5)**  
    Choose which fields you want to show for the service appointment and waitlist participant cards on the lobby management tab. You can also configure the button names and define the wait time durations.
- **[Customize the Sequence Number on Waitlist Participant Cards](https://help.salesforce.com/s/articleView?id=platform.ls_customize_waitlist_participant_card_sequence.htm&release=264.0.0&type=5)**  
    Use a custom field on the waitlist participant object to replace the system-generated 1, 2, 3 prefix on waitlist participant cards. Lobby Management renders whatever value the mapped field contains, so your business logic decides what each card shows.
- **[Subscribe to Lobby Management Greeter Dashboard Events](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_greeter_dashboard_message_channel.htm&release=264.0.0&type=5)**  
    When a greeter changes the service territory in the Lobby Management dashboard, Salesforce Scheduler publishes a Lightning Message Service (LMS) event on the `lightning__appointmentBooking_greeterDashboard` channel. Subscribe from a custom Lightning web component or Aura component to keep custom waitlists, appointments, or data views in sync with the selected territory.
- **[Lobby Management for Scheduled Service Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_for_scheduled_appointments.htm&release=264.0.0&type=5)**  
    Greeters can use lobby management to check in customers, monitor their wait time, or mark them as a no-show. Greeters can also reschedule or reassign an appointment if the assigned service resource is unavailable. Lobby management notifies service resources when their customers are waiting to be attended.
- **[Lobby Management for Drop In Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_for_drop_in_appointments.htm&release=264.0.0&type=5)**  
    With Drop In Appointments, you can easily manage customers who visit your business locations without prior appointments. Territory managers can create waitlists—virtual queues— for their service territories, while greeters can capture and add customer details to the waitlists. Service resources get notified about and can accept drop-in appointments while customers wait in the lobby.
- **[Self Check-In Experience for End Users with Lobby Management](https://help.salesforce.com/s/articleView?id=platform.ls_self_checkin_for_endusers_with_lobby.htm&release=264.0.0&type=5)**  
    Let customers check in by scanning a QR code to manage waitlists more efficiently.