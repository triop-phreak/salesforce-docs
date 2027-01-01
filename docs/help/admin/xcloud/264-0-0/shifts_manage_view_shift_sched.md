---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12fa43af12f56a00ae0e69272ef10024dc3fda2e3bf35366e3033cd9a78bde4
title: Manage and View Shift Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_manage_view_shift_sched.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_manage_view_shift_sched.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b90d4b2a76ddd3b38dd5dea7f3b30418eb32eaebd89df2c271f20e595e473e6
description: View upcoming shifts as a planner or a worker. Planners can switch to the schedule view to see weekly shifts grouped by service resource or job profile in a calendar.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage and View Shift Schedules

View upcoming shifts as a planner or a worker. Planners can switch to the schedule view to see weekly shifts grouped by service resource or job profile in a calendar.

## Manage Shift Schedules

To plan and assign upcoming shifts:

- From the App Launcher, open **Shifts**. The **All Shifts** list view shows every shift.
- Because you can have a large number of shifts, create a custom list view that filters shifts by service territory, job profile, or other criteria.
- Switch to the schedule view to see a weekly calendar of shifts. Group the calendar by service resource to see the shifts assigned to each worker, or by job profile to see coverage by role.

Keep these considerations in mind when you work with custom list views in the schedule view:

- Quick search and logical filter expressions that use the NOT operator aren't supported. If your filter logic uses NOT, adjust the filter to use the **does not contain** operator instead.
- The schedule view shows shift assignments in the service territory's time zone. Turn off **Show Territory Time Zone** to see shifts in your own time zone.

## View Your Shift Schedule

How workers view their shift assignments depends on whether they're using Shift Scheduling or Frontline Workforce Management.

- In Shift Scheduling, workers can view their assigned shifts from their service resource record. Open **Service Resources** from the App Launcher, click the **Related** tab, and then click **Shifts**.
- In Frontline Workforce Management, workers can view their shift assignments from Home.

#### See Also

- [Streamline Operations with Shifts and Templates](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shifts.htm&release=264.0.0&type=5 "Create shifts for particular dates and times when you need coverage, and then assign those shifts to workers.")
- [Gain Real-Time Visibility with Schedule Manager](https://help.salesforce.com/s/articleView?id=xcloud.shifts_schedule_manager.htm&release=264.0.0&type=5 "Use the Schedule Manager to get a real-time visual overview of shifts, staffing levels, and coverage across service territories and job profiles.")
- [View and Manage Approval Requests](https://help.salesforce.com/s/articleView?id=xcloud.shifts_approval_requests.htm&release=264.0.0&type=5 "If your admin has set up an approval process for shift assignments, planners can review pending approvals directly from the Schedule Manager.")