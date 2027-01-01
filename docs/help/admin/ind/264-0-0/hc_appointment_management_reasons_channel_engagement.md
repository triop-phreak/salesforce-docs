---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5701cfe78c3acd181efef4db00b5290abc06fdfabc7945caae88ff5a0f37b317
title: Create Appointment Reasons and Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointment_management_reasons_channel_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_reasons_channel_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82124d68d2205351f86f3f1617366b559f683a1c5f1c17163fee164227bd7ede
description: Create appointment reasons to give patients easy-to-understand options when they book appointments through an Experience Cloud site. When a patient selects an appointment reason, it connects to the underlying work type to fetch available time slots. Use engagement channels to designate the channel for the appointment; such as in-person, video, and phone. The final step is to connect the appointment reason with the engagement channel type so that the scheduler is shown appointment slots that meet both criteria.
products:
  - Health
release: "264"
---
# Create Appointment Reasons and Engagement Channel Types

Create appointment reasons to give patients easy-to-understand options when they book appointments through an Experience Cloud site. When a patient selects an appointment reason, it connects to the underlying work type to fetch available time slots. Use engagement channels to designate the channel for the appointment; such as in-person, video, and phone. The final step is to connect the appointment reason with the engagement channel type so that the scheduler is shown appointment slots that meet both criteria.

- **[Provide User-Friendly Appointment Reasons](https://help.salesforce.com/s/articleView?id=ind.appointment_reason.htm&release=264.0.0&type=5)**  
    Give patients a set of easy-to-understand options to pick from when they’re asked the reason for booking an appointment through an Experience Cloud site.
- **[Create Engagement Channel Types for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_create_engagement_channel_types.htm&release=264.0.0&type=5)**  
    Engagement channels are mediums, such as Phone, Video, and In Person that practitioners use to conduct appointments with patients. To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types. If you already set up engagement channel types when you configured shifts for Salesforce Scheduler, you can skip this task.
- **[Create Appointment Reason Engagement Channel Types for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_create_appointment_reason_engagement_channel_types.htm&release=264.0.0&type=5)**  
    An appointment reason engagement channel type connects the appointment channel with the appointment reason. For example, create an appointment reason engagement channel type for an Annual Checkup appointment reason and an In Person engagement channel type.
- **[Set Up Static Resources for Appointment Reason Records](https://help.salesforce.com/s/articleView?id=ind.admin_appointment_self_scheduling_workflow_static_resources.htm&release=264.0.0&type=5)**  
    Set up static resources to display the images used in Omnistudio Flexcards for appointment reasons. You can only use static resources within your Salesforce org, so you can’t host content here for other apps or websites.