---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c39f8312896971a15dc3fedb130bb9bfd8886bf6d482700070f2f35277ef9955
title: Streamline Operations with Shifts and Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e953a8c7ed5725a87c06ca21404b54bfc40cc32aea4b6942a347df9a15f5a4b
description: Create shifts for particular dates and times when you need coverage, and then assign those shifts to workers.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Streamline Operations with Shifts and Templates

Create shifts for particular dates and times when you need coverage, and then assign those shifts to workers.

You can create shifts manually, using shift templates, or using shift templates and shift patterns. When you create shifts with shift templates, you can create many shifts at once. If you want to create a repeating pattern of shifts, create shift patterns to use with your shift templates.

After you create active shift templates and shift patterns, in the Schedule Manager, click **New from Pattern** to quickly create multiple shifts for the upcoming weeks. If you specify a service resource who isn't available in the pattern, the shift is still created and assigned. For example, if a worker has a scheduled Resource Absence, the shift is still created and assigned to that resource.

Here's how to create a shift manually.

1. Open **Shifts** from the App Launcher.
2. Select a list view from the dropdown menu.
    
    Because the All Shifts list view can contain many shifts, we recommend that you create a custom list view. For example, create a list view that filters shifts by service territory or other criteria.
3. Change to the schedule view.
4. Hover over the calendar in the column for the date you want this shift to occur on, and click **\+ New Shift**.
5. Select a start and end time for the shift. A second set of times shows the shift's start and end in the service territory's time zone.
6. Select a shift status. You can specify custom shift status values, or use these defaults.
    - Tentative—The shift is tentatively defined. It can be assigned to a service resource or unassigned.
    - Published—The shift is assigned to a service resource and published. In Frontline Workforce Management, the worker can view it in Home. In Shift Scheduling, the worker can see the shift schedule with the user permission View Shift Scheduling Results.
    - Confirmed—The shift assignment is confirmed.
7. Optionally, fill in the rest of the fields.
    1. Add the service territory and job profile.
        
        The service territory indicates where the work takes place. The job profile describes the expertise needed for the work.
    2. Select a service resource. When the scheduling tools consider a shift that's already assigned, they look for the best match. They can keep or override your service resource selection.
8. Click **Save**. Or to create another shift, click **Save & New**.
9. View your new shifts in your custom list view or the schedule view.

- **[Create Shift Templates](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shift_templates.htm&release=264.0.0&type=5)**  
    Create shifts more quickly with templates. Insert a template of prepopulated fields instead of manually completing fields in the shift creation pane.
- **[Non-Standard Shifts](https://help.salesforce.com/s/articleView?id=xcloud.shifts_nonstandard_shifts.htm&release=264.0.0&type=5)**  
    Non-standard shifts are shifts not sought by workers for various reasons, such as inconvenient hours or increased workload. Identifying and marking shifts as non-standard helps the planner assign shifts in a more equitable and balanced way, which can reduce worker dissatisfaction and attrition.

#### See Also

- [Gain Real-Time Visibility with Schedule Manager](https://help.salesforce.com/s/articleView?id=xcloud.shifts_schedule_manager.htm&release=264.0.0&type=5 "Use the Schedule Manager to get a real-time visual overview of shifts, staffing levels, and coverage across service territories and job profiles.")
- [View and Manage Approval Requests](https://help.salesforce.com/s/articleView?id=xcloud.shifts_approval_requests.htm&release=264.0.0&type=5 "If your admin has set up an approval process for shift assignments, planners can review pending approvals directly from the Schedule Manager.")
- [Manage and View Shift Schedules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_manage_view_shift_sched.htm&release=264.0.0&type=5 "View upcoming shifts as a planner or a worker. Planners can switch to the schedule view to see weekly shifts grouped by service resource or job profile in a calendar.")