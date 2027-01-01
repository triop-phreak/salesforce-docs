---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f444e180c2b45c5db275b63327afd44c9c45ffd754633c1a49590010722d71e
title: Create Operating Hours for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_oh_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_oh_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b29e757d9248880611a091a3cb0e707eaa3d1821cf9fb30e53fc9400ff270f91
description: Set operating hours to make sure your field service workforce is available for appointments during their working hours. Define customer availability so that appointments are scheduled when customers can receive service, and establish default Appointment Booking and entitlement-based appointment windows to enhance service delivery. This approach ensures efficient scheduling, aligning workforce and customer availability for improved satisfaction.
products:
  - Field Service
release: "264"
---
# Create Operating Hours for Field Service

Set operating hours to make sure your field service workforce is available for appointments during their working hours. Define customer availability so that appointments are scheduled when customers can receive service, and establish default Appointment Booking and entitlement-based appointment windows to enhance service delivery. This approach ensures efficient scheduling, aligning workforce and customer availability for improved satisfaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88711e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To view operating hours and time slots:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Read on operating hours</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To create operating hours:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Create on operating hours</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To assign operating hours to service resources:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Edit on service resources</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To assign operating hours to service territories:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Edit on service territories</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To assign operating hours to accounts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Edit on accounts</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To update, create, or delete time slots:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Edit on operating hours</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">To assign holidays to operating hours:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88711e70 ">Edit on operating hours</td>

        </tr>
      </tbody>
    </table>

We recommend creating operating hours in Guided Setup—a Field Service managed package feature—to save time and gain visibility into how they’re used. Operating hours are an element of the following Guided Setup steps.

- Create Service Territories
- Create Service Resources
- Customize Appointment Booking

You can also create and manage operating hours from the Operating Hours tab, outside of Guided Setup. By default, only System Administrators can view, create, and assign operating hours. Also, operating hours aren’t available in the Organization-Wide Default Sharing Settings.

Operating hours are composed of time slots, which are managed from the Time Slots related list on an operating hours record. Time slots can vary by day. A day can have multiple time slots, but they must be adjacent for the hours to be respected during optimization. For example, an operating hours record can have the following time slots.

- Monday, 9 AM to 5 PM
- Tuesday, 9 AM to 5 PM
- Wednesday, 6 AM to 12 PM _and_ Wednesday, 12 PM to 6 PM
- Thursday, 9 AM to 5 PM
- Friday, 9 AM to 5 PM

If a resource is unavailable during the day at a specific time slot, you must indicate this using Resource Absence, and not split availability. For example, if a service resource is available on Wednesday, 6 AM to 12 PM, and again from 1 PM to 6 PM, then extend availability from 6 AM to 6 PM and insert a Resource Absence between 12 PM and 1 PM.

Each operating hours record is associated with a time zone, which ensures that scheduling and optimization work properly. For appointment booking hours, Field Service uses the time zone listed on the operating hours of the service appointment’s service territory. This way, one operating hours record can be used to represent appointment booking windows across your customer base.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you have access to 2,000 or more service territories, the service territories list shows only selected territories. Use the search bar to find territories that aren't selected. [24-hour operating hours coverage](https://help.salesforce.com/s/articleView?id=service.fs_enable_24hour_ra_for_all_resources.htm&type=5&language=en_US) is supported for mobile workers and capacity-based resources only when you're using Enhanced Scheduling and Optimization.

## Assigning Operating Hours to Service Resources

A service resource’s hours can vary depending on the service territory where the resource is working. Service resources therefore have unique operating hours for their primary and secondary territories. Service territory members automatically use their service territory’s operating hours, although the Operating Hours field on the service territory member record appears blank. If a resource needs different operating hours than their territory, assign them separate operating hours on their service territory member record.

To view a service territory member record, click the member number in one of the following related lists.

- Service Territory Members list on the service territory
- Service Territories list on the service resource

Operating hours listed on a secondary territory member record are respected during scheduling only if:

- They’re identical to or contained within the resource’s primary territory membership’s hours if you aren’t using Enhanced Scheduling and Optimization.
- **Respect secondary STM operating hours** is selected. From the App Launcher, find and select the Field Service Admin app. Go to **Field Service Settings** | **Scheduling** | **General Logic**.

Otherwise, the primary service territory operating hours are used.

For example, suppose Shelly has a primary and secondary service territory. Her Monday hours are 12:00 PM to 5:00 PM in the primary territory, but 9:00 AM to 5:00 PM in the secondary territory. When she’s being scheduled to a Monday service appointment in the secondary territory, her primary hours are used because they’re more restrictive.

When you aren’t using Enhanced Scheduling and Optimization, secondary operating hours don’t contribute to resource availability because they’re always fully contained in the primary operating hours. When you’re using Enhanced Scheduling and Optimization, because secondary operating hours don’t need to be fully contained, operating hours on secondary service territories adds resource availability. You can increase resource utilization and reduce response time by enabling your resources to service multiple time zones in one shift. Set operating hours on secondary service territories in various time zones to maximize resource availability. For example, a mobile worker can service adjacent cities in different time zones. Or, a service resource can provide technical assistance from a call center to New York, Tel Aviv, London, and Sydney.

For example, Melissa has Columbus, GA, as her primary service territory with 9:00 AM to 5:00 PM operating hours and has a secondary service territory Phenix City, AL, also with 9:00 AM to 5:00 PM operating hours. Columbus, GA is in a time zone that’s 1 hour ahead of Phenix City, AL. Melissa's availability is calculated from each respective territory's operating hours such that Melissa is available to work for 9 hours overall. During the first hour of her shift, Melissa services only Columbus, GA, while for the next 7 hours, she covers both territories. During the last hour of her day, Melissa services only Phenix City, AL.

![Operating hours in multiple timezones](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/shifts_oh_over_multiple_time_zones.png)

## Enforcing Operating Hours

If the Field Service managed package isn’t installed, operating hours serve as a suggestion rather than a rule. If the managed package is installed, here’s how operating hours affect scheduling.

- During schedule optimization, service resources are assigned only to appointments that fall within the operating hours listed on their service territory member record or, if none is listed, on the primary service territory record.
- The Field Service - [Service Appointment Visiting Hours](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_visiting_hours.htm&release=264.0.0&type=5 "Service Appointment Visiting Hours is an Apex work rule type that enforces your customers’ operating hours. For example, if an account’s operating hours are weekdays between 8:00 AM and noon, appointments for that customer are scheduled only within those hours.") work rule type ensures that a customer’s appointments fall within their account’s operating hours. Add a work rule of this type to any scheduling policy. When you’re using Enhanced Scheduling and Optimization, visiting hours use the time zone of the operating hours record or the time zone of the service appointment’s service territory, depending on your defined setting. When you’re not using Enhanced Scheduling and Optimization, visiting hours use the time zone of the service territory.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Create Apex triggers that limit time slot settings. For example, restrict the start and end times on time slots to half-hour increments, or prohibit end times later than 8 PM.

## Continuous Resource Availability with Operating Hours for All Service Resources

Need your service resources available around the clock? Whether it’s capacity-based resources, individual resources, or crews, configuring 24-hour availability makes sure your team is ready to handle both standard and on-call tasks.

To enable continuous resource availability via operating hours, start by creating or updating an operating hours record. This setup makes your resources available around the clock without specific start and end times. You can define time slots to reflect standard, extended, or on-call hours, depending on the resource type.

- For capacity-based resources (such as contractors): Define one continuous time slot to ensure uninterrupted coverage for the entire time period.
- For individual resources and crews: Define either one continuous time slot for 24-hour coverage or separate time slots for standard and extended hours. Standard hours represent the usual work schedule, while extended or on-call hours cover periods when work can be assigned for specific scenarios, such as emergencies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To assign work during extended hours for specific appointments, such as emergencies, set up record set filter criteria with the source object set to Time Slot and the filtered object set to Service Appointment. Include a designated work rule in the scheduling policy and select the Overtime checkbox in the resource availability rule to allow overtime assignments. See [Guidelines for Recordset Filter Criteria](https://help.salesforce.com/s/articleView?id=service.fs_rfc_considerations.htm&type=5&language=en_US) and [Work Rule Type: Service Resource Availability](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_resource_availability.htm&type=5&language=en_US).

For example, for capacity-based resources, you can define a time slot that spans 12:00 AM to 12:00 AM across all days of the week. Doing so makes sure that resources are consistently available without interruptions or specific start and end times.

![24 hour resource availability example screen for contractors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_oh_create_24hour_availability_example_contractors.png)

For individual resources and crews, create categorized operating hours that include both standard working hours (for example, 9:00 AM to 5:00 PM) and extended or on-call hours (for example, 12:00 AM to 9:00 AM and 5:00 PM to 12:00 AM). This approach provides flexibility for assigning specific types of work, such as emergency tasks, during extended periods.

![24 hour resource availability example screen for individual resources or crews](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_oh_create_24hour_availability_example_individuals_crews.png)

If you’re not using the time slot editor, define a unified time slot logic for 24-hour coverage by creating daily slots from 12:00 AM to 11:59 PM. Doing so ensures seamless availability across days, because the system automatically merges these time slots into one continuous period.

![24 hour resource availability example screen for daily slots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_oh_create_24hour_availability_example_daily_slots.png)

You can alternatively set up continuous availability using shifts. See [Create Flexible Work Shifts](https://help.salesforce.com/s/articleView?id=service.fs_shifts_create.htm&type=5&language=en_US).

## Adding Holidays to Operating Hours

Modify operating hours by adding holidays, which represent closures or important dates. Holidays appear as unavailable time in the Classic Dispatch Console, and an icon near the date displays holiday details. The shift schedule view also shows holidays as unavailable time. But you can add availability with a shift marked as a holiday shift. Holiday shifts let you assign mobile workers to holiday dates that would otherwise be blocked off.

You can assign holidays to individual service resources by creating operating hours assigned to the specific service resource. Individualized operating hours let you adjust a worker's availability based on birthdays, religious holidays, or personal schedules.

To apply holiday logic during schedule optimization, make sure Enhanced Scheduling and Optimization is enabled in Field Service Settings. Otherwise, holidays are marked on the calendar but don’t impact scheduling.

When you’re using Enhanced Scheduling and Optimization, you can add holidays that represent the time when customers aren’t available to receive services. These holidays take precedence over the customers’ preferences for operating hours.

For recurring holidays, only the first upcoming holiday is shown on the Gantt and accounted for in scheduling and optimization. Subsequent holidays show on the Gantt after the first holiday passes.

- **[Guidelines for Creating Operating Hours for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_considerations.htm&release=264.0.0&type=5)**  
    Operating hours in Field Service can represent the availability of a mobile worker for scheduled work (defined on the Service Territory or Service Territory Member record), appointment booking arrival windows (defined as a default in Field Service Settings, or per Work Order, via Entitlements), and customer availability requirements (Visiting Hours on the Work Order). Learn how to set operating hours for each scenario.
- **[Add Holidays to Operating Hours](https://help.salesforce.com/s/articleView?id=service.fs_oh_holidays.htm&release=264.0.0&type=5)**  
    Holidays help you manage the schedule when your business is closed. Create holidays, then add the holidays to your operating hours. Scheduling and optimization processes can take your holidays into account so that work isn't scheduled.
- **[24-Hour Continuous Availability for All Service Resources](https://help.salesforce.com/s/articleView?id=service.fs_enable_24hour_ra_for_all_resources.htm&release=264.0.0&type=5)**  
    Ensure 24-hour availability for all service resources, including capacity-based and individual resources or crews, to support seamless scheduling across standard and extended working hours. This setup, available only when you're using Enhanced Scheduling and Optimization, is essential for roles requiring round-the-clock coverage, such as emergency services or IT support.

#### See Also

- [Guidelines for Creating Operating Hours for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_considerations.htm&type=5&language=en_US)
- [Operating Hours Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_fields.htm&release=264.0.0&type=5 "Operating hours and time slots have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Time Zones and Appointment Booking](https://help.salesforce.com/s/articleView?id=service.pfs_time_zones.htm&release=264.0.0&type=5 "In large field service operations, the service appointment’s call center rep, assigned resource, and customer could all be in different time zones. Field Service’s appointment booking process shows each user’s appointment details in their own time zone.")
- [Work Rule Type: Service Appointment Visiting Hours](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_visiting_hours.htm&release=264.0.0&type=5 "Service Appointment Visiting Hours is an Apex work rule type that enforces your customers’ operating hours. For example, if an account’s operating hours are weekdays between 8:00 AM and noon, appointments for that customer are scheduled only within those hours.")
- [Guidelines for Setting Up Field Service Contractors](https://help.salesforce.com/s/articleView?id=service.fs_setting_up_contractors.htm&release=264.0.0&type=5 "If you run a field service operation, it’s likely that you work with contractors in addition to your full-time employees. Learn how to incorporate contractors into your field service processes.")