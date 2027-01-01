---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 068d40b78ef51d73fec0c2d1f3202c2d8ee9446934724a3caa7d6c0086598cb4
title: Gain Real-Time Visibility with Schedule Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_schedule_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_schedule_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12eabeb62e22297d5a62bbf007cc4f61a25b40db4571e5e3faa82b504dc25b6c
description: Use the Schedule Manager to get a real-time visual overview of shifts, staffing levels, and coverage across service territories and job profiles.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Gain Real-Time Visibility with Schedule Manager

Use the Schedule Manager to get a real-time visual overview of shifts, staffing levels, and coverage across service territories and job profiles.

## What You Can Do in Schedule Manager

From the Schedule Manager, planners can:

- View shifts across a full week or a single day in a Gantt calendar
- Switch between the **Service Resource** view and the **Job Profile** view
- See staffing metrics—Net Staffing, Scheduled Staffing, and Required Staffing—at a glance
- Create, edit, and manage shifts without leaving the calendar
- Link a capacity plan to drive staffing targets in the view

## Week View

The Week View is the default view in Schedule Manager. It displays shifts across a 7-day span, with each day represented as a column (Monday through Sunday).

At the top of the calendar, a summary panel shows three staffing metrics across each day of the week:

 
| Row | Description |
| --- | --- |
| Net Staffing | The difference between scheduled and required staffing. Positive values indicate overstaffing; negative values indicate a gap. |
| Scheduled Staffing | The total number of workers scheduled to work during each interval of the day. |
| Required Staffing | The number of workers needed based on workload forecasts. Populated when a capacity plan is linked to the view. |

Below the summary panel, shifts are grouped by service territory (for example, LA, NY, and SF). Each territory row shows the territory name, resource count, and local time zone. Expand a territory to see the individual service resources and their assigned shifts for the week.

To navigate the Week View:

- Use the < > arrows to move backward or forward by one week.
- Click **Today** to return to the current week.
- Use the date picker to jump to a specific week.
- The **Adjust View** panel (gear icon) lets you toggle **Show Territory Time Zone** and link a **Capacity Plan** to populate the Required Staffing row.

## Day View

The Day View shows shifts for a single day, with hourly time slots displayed horizontally across the calendar. It provides a more granular look at coverage within a day.

To switch to Day View, click the **Week** dropdown and select **Day**. The calendar re-renders to show the selected date across a 24-hour timeline (12 AM through 11 PM).

The same three staffing metric rows (Net Staffing, Scheduled Staffing, Required Staffing) appear at the top, now broken down by hour instead of by day. Below the metrics, service territories expand to show individual resources and their shift blocks positioned along the hourly timeline.

Above the Gantt area, the **Shifts** tab shows shifts that need to be assigned or reviewed for the selected day.

To navigate Day View, use the < > arrows to move to the previous or next day, click **Today** to jump to the current date, or use the date picker to select a specific day.

## Service Resource View

The Service Resource view groups the schedule by individual workers, organized within their service territory. This is the default grouping when you open Schedule Manager.

Each service territory appears as a collapsible group header showing:

- Territory abbreviation (for example, SF, LA, or NY)
- Resource count for that territory (for example, Resources: 1)
- Local time zone and current local time

Expand a territory to see a row for each service resource assigned to it. Each row shows the worker's name and any shifts assigned to them during the selected time period as color-coded blocks on the Gantt.

Shift blocks are color-coded by status:

 
| Color | Status |
| --- | --- |
| Blue with dotted outline | Tentative |
| Blue with solid outline | Published or Confirmed |

Unassigned shifts appear in an **Unassigned Shifts** section at the top of the territory list.

## When to Use Service Resource View

Service Resource view is best for answering questions like:

- Which workers are scheduled this week?
- Does a specific worker have gaps or overlapping shifts?

## Job Profile View

The Job Profile view groups the schedule by job profile rather than by individual worker. This view is most useful for planners who need to understand staffing coverage by skill or work type across your locations or operational territories.

To switch to this view, click the **Service Resource** dropdown and select **Job Profile**. The calendar re-renders with job profiles as the row groupings.

Each job profile (for example, Billing Calls, Field Repairs, or Site Inspections) appears as a collapsible group header. The header displays four key metrics for the selected period:

 
| Metric | Description |
| --- | --- |
| Resources | The number of service resources assigned to this job profile. |
| Net Staffing | Net difference between scheduled and required coverage (shown in green for surplus, red for deficit). |
| Coverage % | The percentage of required time intervals that have at least one worker scheduled. |
| Utilization % | The percentage of scheduled capacity being used relative to available capacity. |

Expand a job profile to see a sub-row for each service territory that has resources assigned to that profile. Each sub-row shows the shift hours and number of shifts for that territory.

## When to Use Job Profile View

Job Profile view is best for answering questions like:

- Is a specific job profile adequately staffed this week?
- Which job profiles have coverage gaps?
- How is utilization distributed across work types?

## Adjust the View

Click the gear icon (Open settings) in the top-right corner of Schedule Manager to open the **Adjust View** panel.

 
| Setting | Description |
| --- | --- |
| Show Territory Time Zone | When enabled, shift times display in the service territory's local time zone. When disabled, shifts display in the logged-in user's time zone. |
| Capacity Plan | Link a capacity plan to populate the Required Staffing row with forecasted staffing targets. Select a plan from the dropdown, or select **No Plan** to hide required staffing data. |
| Group by Service Territory | Toggle to switch between grouping service resources by territory or displaying a flat list of all service resources. |
| Hide Net Staffing | Toggle to show or hide the Net Staffing comparison summary component at the top of the calendar grid. |

## Create Shifts from Schedule Manager

Planners can create individual, template-based, and pattern-based shifts directly from the Schedule Manager toolbar without switching to the Shifts app.

## Create a New Shift

From Schedule Manager, click **New**. The **New Shift** form opens in a new subtab. Fill in the required fields:

- **Start Time** and **End Time** (date and time)
- **Status** (Tentative, Published, or Confirmed)

Optionally fill in:

- **Job Profile**—The skill or work type required for the shift
- **Service Territory**—Where the shift takes place
- **Service Resource**—The worker to assign
- **Time Slot Type**—Normal or custom type
- **Label**—A custom label for the shift
- **Non-Standard**—Mark shifts that are less desirable (for example, weekends or overnight)
- **Background Color**—Choose a custom color to visually distinguish the shift in the Gantt

Review the **Shift Cell Preview** to see how the shift appears in the calendar. Click **Save**, or **Save & New** to create another shift immediately.

## Create Shifts from a Template

Click **New from Template** to open the shift creation form prepopulated with a template's fields. Templates speed up shift creation when the same shift pattern repeats frequently.

## Create Shifts from a Pattern

Click **New from Pattern** to create multiple shifts at once using a repeating shift pattern. Specify the service resource, pattern, and date range, and the system generates all matching shifts.

## Relationship to Shifts App

All shifts created or modified in Schedule Manager are the same Shift records accessible from the **Shifts** app in the App Launcher. Planners who use the Shifts table view, Mass Shift Update, or Batch Assign tools continue to work with the same data. The Schedule Manager is an additional visual entry point to the same shifts, not a separate system.

Planners who use the schedule view in the Shifts app can access the same scheduling capabilities through the Schedule Manager, with the added benefit of staffing metrics, Day View, and Job Profile grouping.

#### See Also

- [Streamline Operations with Shifts and Templates](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shifts.htm&release=264.0.0&type=5 "Create shifts for particular dates and times when you need coverage, and then assign those shifts to workers.")
- [View and Manage Approval Requests](https://help.salesforce.com/s/articleView?id=xcloud.shifts_approval_requests.htm&release=264.0.0&type=5 "If your admin has set up an approval process for shift assignments, planners can review pending approvals directly from the Schedule Manager.")
- [Manage and View Shift Schedules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_manage_view_shift_sched.htm&release=264.0.0&type=5 "View upcoming shifts as a planner or a worker. Planners can switch to the schedule view to see weekly shifts grouped by service resource or job profile in a calendar.")