---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33787c6b91cc872488210ea8d7afad35d553cb61c35cdbc45bb2b741a008a90
title: Get Started with Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointment_management_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 349c211f75ad7c0d701d8e2a17373da129170da6658326ab0f2491e0e5ebe0c1
description: Before you can use Intelligent Appointment Management, set up Provider Search and verify that the Care Provider Searchable Field records are populating correctly. Next, set up the users who schedule appointments for patients, such as call center agents and coordinators. Then, create the records you need to connect patients to the right provider. After these steps are complete, configure your back-end scheduling system to view appointment slots.
products:
  - Health
release: "264"
---
# Get Started with Intelligent Appointment Management

Before you can use Intelligent Appointment Management, set up Provider Search and verify that the Care Provider Searchable Field records are populating correctly. Next, set up the users who schedule appointments for patients, such as call center agents and coordinators. Then, create the records you need to connect patients to the right provider. After these steps are complete, configure your back-end scheduling system to view appointment slots.

- **[Get Your Org Ready for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.set_up_data_for_appointment_management.htm&release=264.0.0&type=5)**  
    Enable the features and assign the permissions required for provider scheduling and asset scheduling.
- **[Enable Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.meet_the_appointment_management_setup_requirements.htm&release=264.0.0&type=5)**  
    Turn on Intelligent Appointment Management settings to get started with Intelligent Appointment Management. Follow guided setup steps that walk you through basic data setup and additional tasks such as connecting to Salesforce Scheduler or an external scheduling system. You can also optionally set up features such as patient self-scheduling and advanced mutli-step scheduling.
- **[Create Call Center Agent and Care Coordinator Users](https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_call_center_agent_and_care_coordinator_roles.htm&release=264.0.0&type=5)**  
    Create profiles for call center agents and care coordinators if these profiles don't exist already. People in these roles book appointments for patients in Intelligent Appointment Management. After you create the profiles, you create user records and assign permission sets.
- **[Create Appointment Modes](https://help.salesforce.com/s/articleView?id=ind.create_appointment_modes.htm&release=264.0.0&type=5)**  
    An appointment scheduled with a provider or with an asset such as a clinic can take place over phone, video, or in person. Add appointment modes to the Default Appointment Type field in the Work Type object if you use an external scheduling system or you use operatng hours in Salesforce Scheduler. If you use shifts in Salesforce Scheduler, skip this task and use engagement channels instead.
- **[Configure Visit Types](https://help.salesforce.com/s/articleView?id=ind.configure_visit_types.htm&release=264.0.0&type=5)**  
    Create visit types (also known as appointment templates) to help users view appointment availability for relevant providers and assets. For example, to schedule preventative care appointments with providers, create a visit type such as Annual Check Up. Or to schedule imaging scans, create a visit type such as MRI Imaging. To set up a visit type, create a work type record.
- **[Link a Visit Type to a Care Specialty](https://help.salesforce.com/s/articleView?id=ind.link_a_visit_type_to_a_care_specialty.htm&release=264.0.0&type=5)**  
    For provider scheduling, create a work type care specialty record to link a visit type to a care specialty. When a scheduler selects a visit type in the Intelligent Appointment Management console to schedule an appointment, the linked care specialty is auto-selected in the console.
- **[Provide Appointment Statuses and Status Categories](https://help.salesforce.com/s/articleView?id=ind.configure_appointment_status_values.htm&release=264.0.0&type=5)**  
    Enable users to track the status of their appointments with customized statuses and status categories. You can add status values that are meaningful to your organization in the Status Values Picklist. Map the picklist vales to status categories to help users manage their appointments better.