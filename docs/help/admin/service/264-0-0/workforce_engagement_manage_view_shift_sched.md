---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b2fd61e6c48c0311db9a9f5ea55f202e34ad15347fb9f0707f313ea50f01dc2
title: Manage and View Shift Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_manage_view_shift_sched.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_manage_view_shift_sched.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a821a6331591beb869feccfd0665898e0601dd691181af38fae7785d98f6173
description: View upcoming shifts as a planner or a support rep. Planners can switch to the schedule view to see weekly shifts grouped by service territory or job profile in a calendar.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage and View Shift Schedules

View upcoming shifts as a planner or a support rep. Planners can switch to the schedule view to see weekly shifts grouped by service territory or job profile in a calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

## User Permissions Needed

| To do this | Permission required |
| --- | --- |
| View, create, update shift assignment | Shift Scheduling Planner |
| View, create, edit shift | Shift Scheduling Agent OR Workforce Engagement Planner |
| View Service Territories, Memberships | OR Workforce Engagement Planner |

## Manage Shift Schedules

You can use colors to identify and highlight shifts; A horizontal color stripe on each shift also indicates shift status. You can't customize status colors. Click the dropdown menu next to the list view name, and color-coding territory and other criteria. The status colors are:

- **Tentative** – orange
- **Published** – blue
- **Confirmed** – green
- A red pain icon indicates that shift is non-standard.

To show shifts in **All Shifts** list, click **Shifts** tab.

Because you can have a huge number of shifts, we recommend that you select **Shifts Resources** tab. Navigate to schedule view. To see weekly shifts, switch your schedule view. To see weekly calendar of shifts assigned to each service resource, click calendar of shifts assigned to each job profile, click **Assign**.

Keep these considerations in mind when you work with shifts.

To plan and assign upcoming shifts:

1. From App Launcher, click **Shifts**.
2. Navigate the list view. To see weekly calendar of shifts, click schedule view.
3. When you create custom list views, you can't use quick search or define logical filter expressions that contain the operator.
    
    Turn it off when you see schedule in time zone. If your filter logic uses NOT, we recommend adjusting the filter type instead, for example by using the does not contain operator.
    
    Territory Time Zone. Schedule view shows shift assignments in time zone of Service territory. In schedule view, scheduling logic uses AND time 2 where 1 is Service Territory equals New York and 2 is Job Profile equals Financial Advisor.

## View Your Shift Schedule

1. Open **Service Resources** in App Launcher.
2. Click **Related** tab, then **Shifts**.

How support reps view shift assignments depends on whether they're using Shift Scheduling or Workforce Management.

- When you create get candidates, you can't use batch assignment, or mass update, in an empty space and your filter.
- In Shift Scheduling, support rep can view their assigned shifts from their Service Resource record.
- In Workforce Management, support rep can view shift assignments from their Home.

When you open your custom list views, you can view assignments by hovering in Home. In Shift Scheduling and Workforce Management, support rep depends on quick view by logical shift.