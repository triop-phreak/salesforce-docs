---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd3eacf0c346315da8733836c3a7bb745e95556dd10781517ef0ad96dbed91b6
title: Program Management Module Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_pmm_program_management_module_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23769728e645651d513c1219b1da6d1cf1c199403f18463b0d1d60c9384e66f9
description: Learn what's in Program Management Module (version 1.29) in Summer '22.
products:
  - Education
release: "264"
---
# Program Management Module Release Notes

Learn what's in Program Management Module (version 1.29) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Program Management Module (version 1.29) in Summer '22.
- **[Community Ideas Delivered](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    Check out the features delivered thanks to community input.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Program Management Module (version 1.29) in Summer '22.

## Changes

Learn about the enhancements in Program Management Module (version 1.29) in Summer '22.

- **[Attendance Component](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for the Attendance Component in Program Management Module (version 1.29) in Summer '22.
- **[Guidance Center](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built specific guidance so that admins can get information on preparation, implementation best practices, and customization options.
- **[Fixes and Other Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_pmm_program_management_module_release_notes_238.htm&release=264.0.0&type=5)**  
    Review the fixes and minor enhancements in Program Management Module (version 1.29) in Summer '22.

### Attendance Component

Learn about the improvements for the Attendance Component in Program Management Module (version 1.29) in Summer '22.

- We updated the Attendance Component so you can track different fields for different services by assigning an attendance field set to each service.
- We added the ability to customize attendance statuses to fit your business needs by using buckets and updating the status after it’s been submitted.
- We added filters to make the list of participants more manageable. For example, you can filter out participants that have withdrawn or are waitlisted.
- We added the ability to sort the attendance list by participant’s first or last name.

### Guidance Center

If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built specific guidance so that admins can get information on preparation, implementation best practices, and customization options.

Learn more about [Guidance Center](https://trailhead.salesforce.com/en/content/learn/modules/guidance-center-quick-look).

### Fixes and Other Enhancements

Review the fixes and minor enhancements in Program Management Module (version 1.29) in Summer '22.

- We made it so you can use the Recent Sessions and Bulk Service Delivery Tool components in Experience Cloud sites. Thank you Pedro Fernandez for the contribution.
- We added Attendance Field Set to the Service Object. This field allows you to specify which field set is used on the service session attendance component, based on the selection in the related Service. To use Attendance Field Set, give your users permission to view it and add it to page layouts.
- We created an Active bucket for Program Engagement statuses so you control which program engagements show up in the participant selector panel of Bulk Service Delivery and New Service Schedule.

## Community Ideas Delivered

Check out the features delivered thanks to community input.

- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000gdpgauaj/pmm-make-track-attendance-component-on-service-session-dynamic): PMM: Make 'Track Attendance' Component on Service Session Dynamic
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000gdhbruaj/filtering-service-participants-that-shows-up-on-track-attendance): Filtering Service Participants that shows up on Track Attendance
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000gdh8iuar/allow-custom-program-engagement-fields-to-work-with-pmm-service-schedules): Allow Custom Program Engagement Fields to Work with PMM Service Schedules
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000gdoxkuar/allow-configuration-of-stage-filter-for-the-bulk-service-delivery-group-function): Allow configuration of Stage filter for the Bulk Service Delivery Group function
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000h4bbyuav/show-service-participants-on-track-attendance-in-alphabetical-order): Show Service Participants on Track Attendance in Alphabetical Order
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000gdndzuab/enable-experiencecommunity-availability-for-lwcaura-components): Enable Experience/Community Availability for LWC/Aura Components

## New Metadata

Learn about the new metadata in Program Management Module (version 1.29) in Summer '22.

### Field

- AttendanceFieldSet\_\_c