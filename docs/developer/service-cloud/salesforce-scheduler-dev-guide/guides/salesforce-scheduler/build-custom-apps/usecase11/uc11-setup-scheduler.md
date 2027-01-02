---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc7af294ffda802f6425da37f1cd7a07bd1b46cda37c6f27fac6384b34d4130
title: Set Up Salesforce Scheduler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase11/uc11-setup-scheduler.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-setup-scheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b516eba7f82b3385d55aab70bab61f054e18739fe5389e8703d50c51755b44
products:
  - Scheduler
---

# Set Up Salesforce Scheduler

Set up Salesforce Scheduler for your org. Assign permissions and object access for your users. Update related lists and tab visibility. Configure Salesforce Scheduler settings for multi resource scheduling, concurrent scheduling, multiple time zone selection, and map and location services. If necessary, set up Asset Scheduling for Salesforce Scheduler.

-   **[Create Service Territories](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-service-territories.md)**  


    Create service territories, such as branch locations, to represent your branch or call center, to organize your service resources, and to ensure that the service resources are assigned to appointments near the home branch.

-   **[Create Service Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-service-resources.md)**  


    Create service resources—individual users who can attend customer appointments—so that you can assign appointments to users. You can create a dummy resource, such as DummyResource1, Agent1, or Agent2 that users can schedule appointments with, and then create actual resources to whom these appointments can be assigned later.

-   **[Enable Concurrent Scheduling](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-enable-concurrent-scheduling.md)**  


    Enable concurrent scheduling so that users can use the dummy resource to schedule multiple appointments within the same time slot.

-   **[Assign Concurrent Operating Hours to the Dummy Resource](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-assign-operating-hours-to-stm.md)**  


    Assign operating hours to a service territory member by using the Operating Hours field on the respective member record page. Concurrent time slots are applicable only to service territory members. Assign concurrent time slots to the dummy resource so that only the dummy resource is visible when creating an appointment with concurrent scheduling.

-   **[Configure Scheduling Policy to Enforce Operating Hours](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-assign-scheduling-policy-to-dummy-resource.md)**  


    Use a scheduling policy to enforce one or more rules to find the best service resources for appointments. Apply a scheduling policy to your scheduling process to ensure that an appointment meets the criteria that the policy rules define. Create a scheduling policy for the dummy resource who has set up operating hours. Ensure that the resource is present only when creating an appointment.

-   **[Assign Regular Shifts to Actual Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-assign-shifts-to-actual-resource.md)**  


    Service resources can set up and update their frequently changing work hours by using shifts. Service resources can set up shifts for different work hours for the same service territory, for hours beyond the service territory’s operating hours, and even for multiple service territories. Shifts can also be used to assign service resources for periods that follow a flexible pattern. For example, different working hours at the same service territory or availability of the same service resource at different service territories.

-   **[Configure Scheduling Policy to Enforce Shifts](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-assign-scheduling-policy-to-actual-resource.md)**  


    Use a scheduling policy to enforce one or more rules to find the best service resources for appointments. Apply a scheduling policy to your scheduling process to ensure that an appointment meets the criteria that the policy rules define. Create a scheduling policy for the actual resources who have created working hours by using shifts. Ensure that the resources are present only during appointment reassignment.


