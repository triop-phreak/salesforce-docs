---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d82491f559c2c3458f347bdc24cf1b3adac213901f5c162b056671074eca324
title: Connect APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/salesforce-scheduler-connect-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-connect-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae9ce9a61379876e2bca793fe89df7403a9eee44baf40f1ae801027cb55a91a2
products:
  - Scheduler
---

# Connect APIs

Use Salesforce Scheduler Connect REST APIs to get service territories, get consolidated availability of each service resource within specified territories, and create service appointments.

Salesforce Scheduler is built on the Salesforce platform (also known as Lighting Experience). The Salesforce platform specific API rate limits apply to the Salesforce Scheduler Connect APIs. The rate limit for the Connect APIs is per user, per application, per hour limit. Salesforce Scheduler Connect APIs are better equipped to handle a large number of requests and can support the rate limit of 10000 per user, per application, per hour. For more information on Lightning platform common limits and allocations, see [Connect REST API Limits](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_rate_limits.htm).

The following is a list of Connect APIs available within the Salesforce Scheduler platform.

## Resources

Use Salesforce Scheduler Connect REST APIs to get service territories and create service appointments.

-   [Available Territory Slots](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_available_territory_slots.htm)
-   [Engagement Channel Types](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_engagement_channel_types.htm)
-   [Estimated Wait Time](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_scheduling_estimated_wait_time.htm)
-   [Group Appointments (POST)](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_group_appointments_post.htm)
-   [Service Appointments](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_service_appointments.htm)
-   [Service Territories](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_service_territories.htm)
-   [Waitlists](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_scheduling_waitlists.htm)
-   [Waitlist Check Ins](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_scheduling_waitlist_checkin.htm)
-   [Waitlist Participants](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_scheduling_waitlist_participants.htm)

## Connect REST API Request Bodies

To perform a POST, PATCH, or PUT request, pass query parameters or create a request body formatted in either XML or JSON.

-   [Available Territory Slots Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_available_territory_slots_input.htm)
-   [Assigned Resource Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_assigned_resource_input.htm)
-   [Estimated Wait Time Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_estimated_wait_time_input.htm)
-   [Extended Fields Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_extended_fields_input.htm)
-   [Group Appointments Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_get_group_appointments_input.htm)
-   [Lead Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_lead_input.htm)
-   [Service Appointments Create Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_service_appointments_input.htm)
-   [Service Appointment Update Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_update_service_appointment_input.htm)
-   [Service Appointment Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_service_appointment_input.htm)
-   [Skill Requirement Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_skill_requirement_input.htm)
-   [Waitlist Check In Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_waitlist_check_in_input.htm)
-   [Waitlist Participants Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_update_waitlist_participant_input.htm)
-   [Work Type Input](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_requests_work_type_input.htm)

## Connect REST API Response Bodies

Successful execution of a request to a Salesforce Scheduler Connect REST API resource can return a response body either in JSON or XML format.

-   [Available Territory Slots](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_available_territory_slots.htm)
-   [Available Territory Slots List](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_available_territory_slots_list.htm)
-   [Available Territory Slots Output](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_available_territory_slots_output.htm)
-   [Estimated Wait Time](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_estimated_wait_time_output.htm)
-   [Engagement Channel Type List Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_get_engagement_channel_type_list_resul.htm)
-   [Engagement Channel Type Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_get_engagement_channel_type_resul.htm)
-   [Engagement Channel Type Output](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_get_engagement_channel_type_output.htm)
-   [Extended Fields](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_scheduler_extended_fields_output.htm)
-   [Group Appointments](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_get_group_appointments_output.htm)
-   [Group Appointments List Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_get_group_appointments_list_resul.htm)
-   [Group Appointment Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_group_appointment_resul.htm)
-   [Service Appointment Output](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_service_appointment_output.htm)
-   [Service Appointment Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_service_appointment_result.htm)
-   [Service Territories Output](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_service_territories_output.htm)
-   [Service Territories List Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_service_territories_list_result.htm)
-   [Service Territories Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_service_territories_result.htm)
-   [Waitlist Analytics](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_analytics.htm)
-   [Waitlist Check In](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_check_in_output.htm)
-   [Waitlist Check In Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_check_in_result.htm)
-   [Waitlist Details](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_details.htm)
-   [Waitlist List Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_list_result.htm)
-   [Waitlist Participant Details](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_participant_participant.htm)
-   [Waitlist Participant Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_participant_result.htm)
-   [Waitlist Participants Update](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_participant_update_output.htm)
-   [Waitlist Result](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_output.htm)
-   [Waitlist Service Resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_service_resource.htm)
-   [Waitlist Work Type Group](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_waitlist_work_type_group.htm)
-   [Work Type Group Estimated Wait Time Info](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_work_type_group_est_wait_time_info.htm)

**See Also**  


-   [Connect REST API Developer Guide: Connect REST API Introduction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)
-   [Salesforce Developer Limits and Allocations Quick Reference: About This Quick Reference](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_overview.htm)

