---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a46bebb2872ecaf601c018a0152e50380cc83a3b0630033c780d1d866e3ca17
title: Manage Availability and Exceptions in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_availability_and_exceptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_availability_and_exceptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a03bfaa297d6659d0b999d1af6aa76f9e49a88e413723dce10a703da25dce80f
description: Specify the availability of service resources, operating hours of service territories and work types, and visiting hours for accounts. Manage exceptions, such as holidays, absences, and manually created calendar events. To specify the rules that must be used by Salesforce Scheduler Engine to determine the available time slots, configure scheduling policies and Scheduler settings. Set up features to handle appointment distribution, multiresource scheduling, and concurrent scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Availability and Exceptions in Salesforce Scheduler

Specify the availability of service resources, operating hours of service territories and work types, and visiting hours for accounts. Manage exceptions, such as holidays, absences, and manually created calendar events. To specify the rules that must be used by Salesforce Scheduler Engine to determine the available time slots, configure scheduling policies and Scheduler settings. Set up features to handle appointment distribution, multiresource scheduling, and concurrent scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Manage Availability

To specify service resource availability, use operating hours or shifts. When your service resources have fixed work hours, you—as an admin—or service territory managers can use operating hours to specify service resource availability. When your service resources have flexible work hours, enable shifts. Then, service resources and service territory managers can create and manage shifts records.

Specify the availability of service territories using operating hours. If necessary, specify operating hours of work types and visiting hours for accounts.

## Manage Availability Exceptions

Add exceptions to service territory and service resource availability.

- To avoid appointment bookings when your service territories aren’t operational, use holidays.
- To avoid appointment bookings when your service resources are on leave, use resource absences.
- To avoid bookings when your service resources are unavailable because of other meetings and events, configure scheduling policy rules to check calendars and determine availability.

## Handle Special Appointment Scheduling Cases

Enable and configure features to handle different appointment scheduling scenarios.

- To ensure equitable distribution of appointments among service resources, use appointment distribution.
- To enable users to book multiple service resources for a single appointment, use multi-resource scheduling.
- To enable service resources to take up multiple appointments in a single time slot, use concurrent scheduling.

- **[Set Up Operating Hours in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_oh.htm&release=264.0.0&type=5)**  
    Operating hours represent the time slots during which appointments can be scheduled. For example, if a bank allows mortgage appointments at a branch only Monday through Wednesday, from 8 AM to 2 PM, create operating hours for the mortgage work type that reflect this requirement.
- **[Manage Shifts in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_manage_shifts.htm&release=264.0.0&type=5)**  
    Shifts enable service resources to set up and update their frequently changing work hours. Service resources can set up shifts for different work hours for the same service territory, set up shifts beyond their service territory’s operating hours, and even set up shifts for more than one service territory.
- **[Appointment Distribution](https://help.salesforce.com/s/articleView?id=platform.ls_appointment_distribution.htm&release=264.0.0&type=5)**  
    Appointment distribution lets you allocate appointments quickly and evenly among service resources. An equitable distribution of appointments ensures efficient use of service resources and increased productivity. Salesforce Scheduler uses service resources’ utilization scores to identify and suggest the least occupied eligible service resources for appointments. For an anonymous appointment, the least occupied eligible resource is automatically assigned to the appointment.
- **[Enable and Configure Concurrent Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_concurrent.htm&release=264.0.0&type=5)**  
    With concurrent scheduling, it’s easy to schedule multiple customer appointments in the same time slot. For example, a doctor’s office can let several patients book a Monday 1-2 PM appointment to ensure against downtime. Appointments appear as overlapping events on the Salesforce Calendar.
- **[Enable and Configure Multi-Resource Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_multiresource.htm&release=264.0.0&type=5)**  
    Multi-resource scheduling lets users create appointments that include more than one required service resource. An appointment can have a maximum of five required service resources: one primary required service resource plus four required service resources, including asset resources.
- **[Enable and Configure Capacity-Based Scheduling](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_capacity_based_scheduling.htm&release=264.0.0&type=5)**  
    Control the number of appointments that can be scheduled for a given shift and type of work. Service resources can control the number of appointments per shift to meet customer needs. Territory managers can choose whether to distribute capacity in a shift for a work topic or across multiple work topics
- **[Service Resource Absences in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_service_resource_absences_in_salesforce_scheduler.htm&release=264.0.0&type=5)**  
    Use absences to specify time periods that a service resource is unavailable to attend service appointments for.
- **[Set Up Holidays in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_holiday.htm&release=264.0.0&type=5)**  
    Service territories can be non-operational due to state or regional holiday, or due to unforeseen circumstances. Territory managers can create holidays and link the holidays to the service territories to avoid bookings on days when the service territory is closed. For example, territory managers can create a holiday for Independence day or for a day when there’s heavy snowfall predicted due to which the branch has to close temporarily. Appointments that are already booked for an unplanned holiday require rescheduling.
- **[Check Calendars to Determine Availability of Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_read_calendars_overview.htm&release=264.0.0&type=5)**  
    During an appointment scheduling process, Salesforce Scheduler can check Salesforce calendar events and even external systems to determine the availability of service resources.
- **[Determine Service Resource Availability by Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_overview_operating_hours_for_STM_for_WTGs.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler uses an intersection of operating hours of Service Territory, Service Territory Member, Work Type, and Account to determine service resource availability based on the scheduling policies and scheduler settings. If you want Salesforce Scheduler to also use work type groups to determine availability, enable the Operating Hours for Service Territory Members for Work Type Groups preference in Scheduler Settings. Then, enter work type groups for service territory member operating hours in service territory member records. This setting is enabled by default for orgs created after Summer ’21.

#### See Also

- [How Salesforce Scheduler Determines Available Time Slots](https://help.salesforce.com/s/articleView?id=platform.ls_how_are_time_slots_determined.htm&release=264.0.0&type=5 "When users schedule a service appointment, Salesforce Scheduler uses multiple factors, such as field values, scheduled appointments, absences, Scheduler Settings, and Scheduling Policies to determine available time slots.")
- [Define Rules for Finding Appropriate Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies_overview.htm&release=264.0.0&type=5 "Use a scheduling policy to enforce rules to help your users find the best service resources for an appointment. The scheduling policy ensures that an appointment meets the criteria that the policy rules define. For example, it considers service resources’ skills and service territory membership when searching for service resources. You can modify the Salesforce Scheduler Default Appointment Scheduling Policy or create custom scheduling policies and associate them with flows or use them in API calls.")