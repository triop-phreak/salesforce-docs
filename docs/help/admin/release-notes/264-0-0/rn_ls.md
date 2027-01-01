---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90cfe2ccc8ab938a4c1e8bab31b6b72793653d7628960b6a7eed443f1a81b441
title: Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9513e91c542193772a44406828537b4ddca20a468f0a066b410a734b36fc9174
description: Build agents that help your customers book their own appointments in the new Agentforce Builder. Protect your scheduling flows by having guest users verify their identity with a one-time password before they book, reschedule, or cancel appointments. Show only the times a partner user can actually meet, so bookings don't collide with the meetings they keep outside Salesforce.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Scheduler

Build agents that help your customers book their own appointments in the new Agentforce Builder. Protect your scheduling flows by having guest users verify their identity with a one-time password before they book, reschedule, or cancel appointments. Show only the times a partner user can actually meet, so bookings don't collide with the meetings they keep outside Salesforce.

- **[Create Salesforce Scheduler Agents in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_create_scheduler_agents_in_agentforce_builder.htm&release=264.0.0&type=5)**  
    The new Agentforce Builder now supports Salesforce Scheduler agents, so you can build agents to assist your customers in scheduling appointments. The agents you build appear in the agent list views in the Agentforce Studio app and Agentforce Agents Setup pages. Regardless of where you launch them, these agents always open in Agentforce Builder for a consistent experience.
- **[Verify Guest Identity Before Scheduling with One-Time Passwords](https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_verify_guest_identity_with_otp.htm&release=264.0.0&type=5)**  
    Guest users can now verify their identity with one-time passwords (OTP) sent to their email before booking, rescheduling, or canceling appointments. Entering a name and email address triggers an email with an OTP to confirm their identity. This added verification protects your scheduling flows from unauthorized bookings.
- **[Check Partner Calendar Availability Before Booking](https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_check_partner_calendar_availability_before_booking.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler now checks a partner user's connected external calendar for busy and free times, so customers see only the slots when the partner is genuinely available. Previously, partner users managed their schedules in personal tools, so scheduling flows couldn't account for meetings booked outside Salesforce.