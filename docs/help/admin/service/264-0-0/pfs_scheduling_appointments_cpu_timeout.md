---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a7bd36bb1557bcb458884abf9dd170fa38f1b820bdf461484f96689bb4ab7ea
title: Guidelines for Avoiding Apex CPU Timeouts in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_scheduling_appointments_cpu_timeout.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_appointments_cpu_timeout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff030722eb3f20d7d07b28da6339f3543c3961735358d5eeaff417480d74452
description: Apex CPU timeout is a common limit that is sometimes reached during the Appointment Booking or Candidates actions. This timeout occurs when too many available candidates or too many scheduling slots are provided for appointment booking.
products:
  - Field Service
release: "264"
---
# Guidelines for Avoiding Apex CPU Timeouts in Field Service

Apex CPU timeout is a common limit that is sometimes reached during the Appointment Booking or Candidates actions. This timeout occurs when too many available candidates or too many scheduling slots are provided for appointment booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The more scheduling slot options available, the more processing time is required to validate each option according to every work rule in the scheduling policy and to grade each option by each of the objectives in the scheduling policy.

When you call an Appointment Booking or Get Candidates action using the Apex API, the custom code before and after the API call can also cause this Apex CPU timeout. We recommend trying to optimize this code and avoid long processing time.

To prevent Apex CPU timeouts during Appointment Booking or Get Candidates actions:

- Enable Enhanced Scheduling and Optimization at least for the territories that get the Apex CPU timeout exception. Enhanced Scheduling and Optimization calculates the time slots in a service outside the Salesforce org where no CPU timeout limits apply.
- Filter out as many candidates as possible using more Database work rules in your scheduling policy. Database rules are applied at the SOQL query clause level. These rules immediately disqualify resources and query only the resources that you need, so performance isn’t impacted. The database work rule types include:
    - [Match Territory](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_territory&type=5&language=en_US)
    - [Working Territories](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_working_territories&type=5&language=en_US)
    - [Maximum Travel from Home](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_max_travel_home&type=5&language=en_US)
    - [Extended Match](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_extended_match&type=5&language=en_US)
- Reduce the horizon of the Appointment Booking and Get Candidates operations. You can change the horizon per service appointment by decreasing the gap between the Due Date and the Earliest Start Time, or it can be changed for all your users in Field Service Settings under Scheduling in the General Logic tab. Select the maximum days to get candidates or book an appointment.
- For Appointment Booking, reduce the number of time slots in the operating hours used for appointment booking.
- Enable async logic for problematic service appointments by selecting **Use Async Logic** on the service appointment, available when you’re not using Enhanced Scheduling and Optimization. Using async logic ensures the Appointment Booking calculation runs in a future job with more CPU time, though the duration to retrieve slots isn’t guaranteed. Future jobs run when the platform decides to do so, such that these jobs can be held in the queue for some time. The slots aren’t returned in the same transaction. The job creates an FSL operation object that helps get the results when you’re using the OOTB FSL actions for Appointments Booking or Get Candidates. If you’re using custom code for these actions, some development can be required to enable you to get the slots when using async logic.
- Enable **Limit Apex Operations** in Field Service Settings, available when you’re not using Enhanced Scheduling and Optimization. Limiting Apex operations restricts processing time for the specific scheduling operation, terminating the process when the specified percentage of the timeout limits is reached. The outcome comprises results that have completed processing within the stipulated timeframe. The OOTB UI and API clearly indicate partial processing of results, including the number of service resources completed and the total count of resources involved.