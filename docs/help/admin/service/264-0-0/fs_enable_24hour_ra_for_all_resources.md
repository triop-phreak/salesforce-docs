---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c39ed1bc3367c344d9597161a94135acf5b0f4245114a32228b29dd631452a6
title: 24-Hour Continuous Availability for All Service Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_enable_24hour_ra_for_all_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_enable_24hour_ra_for_all_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9d7c3fd820b79b5f7238e2af389f2b6b23074968755b88fe5c3e0572c140989
description: Ensure 24-hour availability for all service resources, including capacity-based and individual resources or crews, to support seamless scheduling across standard and extended working hours. This setup, available only when you're using Enhanced Scheduling and Optimization, is essential for roles requiring round-the-clock coverage, such as emergency services or IT support.
products:
  - Field Service
release: "264"
---
# 24-Hour Continuous Availability for All Service Resources

Ensure 24-hour availability for all service resources, including capacity-based and individual resources or crews, to support seamless scheduling across standard and extended working hours. This setup, available only when you're using Enhanced Scheduling and Optimization, is essential for roles requiring round-the-clock coverage, such as emergency services or IT support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

You can choose one of these methods to enable continuous availability for your service resources.

- [Set operating hours](https://help.salesforce.com/s/articleView?id=service.fs_oh_create.htm&type=5&language=en_US): Define operating hours to include both standard and extended timeframes to allow for continuous service coverage.
- [Use Shifts](https://help.salesforce.com/s/articleView?id=service.fs_shifts_create.htm&type=5&language=en_US): Tailor shifts to accommodate extended or continuous working hours,to ensure flexibility for specific scenarios such as emergency repairs or high-priority tasks.

## Considerations

For individuals and crews,

- Travel time: For workers with 24-hour availability, travel time is calculated based on assignments within the continuous window. If there are appointments before and after an assignment, travel time is calculated between those appointments. If there are no appointments scheduled within the 24-hour window before or after, and the start of the shift is unknown, the system defaults to calculating travel time to and from the worker's home base. For example, David is a worker with 24-hour availability. If David has only one assignment on Thursday and no appointments within 24 hours before or after, the system calculates travel time from his home base to the assignment and back. However, if David has assignments on both Wednesday and Friday, the system calculates Thursday's travel time between the Wednesday and Friday appointments.
- Sliding in appointment booking and schedule operations: When 24-hour availability is enabled, appointments can slide across shifts since the system treats it as one continuous shift. Without 24-hour availability, appointments are restricted to sliding only within the defined shift.

## Limitations

For individuals and crews:

- Lunch breaks:
    - Fixed Scheduling: Dynamic lunch breaks aren’t supported. You must schedule a fixed lunch break at a specific time instead.
    - 7-Day Optimization: If a 7-day period is optimized for a 24/7 shift, lunch breaks are created for all 7 days, even if only one service appointment is scheduled on the first day. If the appointment is later unscheduled by a dispatcher, the lunch breaks for the remaining days remain on the Gantt.
- Minimized overtime objective: When 24-hour availability is set up with intervals of regular and extended working hours, the minimized overtime objective isn’t supported. For example, during extended working hours, a repair task is scheduled earlier in the extended shift rather than postponed to a later time during regular working hours.

For capacity-based resources:

- Appointment scheduling: Appointments spanning multiple days, such as those crossing midnight, are split across the respective days. Capacity tracking is calculated based on the set daily hours to ensure accurate scheduling.