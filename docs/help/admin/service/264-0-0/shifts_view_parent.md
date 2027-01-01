---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 726835cb0da52453a72d9a786844af8a000d00ab18704d28d110dae67a9da4b1
title: Manage and View Shift Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/shifts_view_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.shifts_view_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2d2b53ee1e9c934d5688c1af5066d115ba23f014e278da2a0020dea24bdfb0c
description: View upcoming shifts as a planner or a support rep. Planners can switch to the schedule view to see weekly shifts grouped by service territory or job profile in a calendar.
products:
  - Service Cloud
release: "264"
---
# Manage and View Shift Schedules

View upcoming shifts as a planner or a support rep. Planners can switch to the schedule view to see weekly shifts grouped by service territory or job profile in a calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78873e61">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78873e61 ">To view, create, and update a shift:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78873e61 ">
                <p>Shift Scheduling Planner</p>
                <p>OR</p>
                <p>Workforce Engagement
                  Planner</p>
                <p>OR</p>
                <p style="margin-bottom:0;">View, create, and edit on Shifts, Job Profiles, Service
                  Territories, Service Resources, Service Territory Memberships</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78873e61 ">To view a shift assignment:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78873e61 ">
                <p>Shift Scheduling Agent</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Workforce Engagement Agent </p>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Workforce Engagement is scheduled for retirement. See [Workforce Engagement Retirement](https://help.salesforce.com/s/articleView?id=000395130&type=1&language=en_US).

## Manage Shift Schedules

To plan and assign upcoming shifts, switch to the schedule view. Planners can see weekly shifts grouped by service territory or job profile in a calendar.

1. From the App Launcher, click **Shifts**.
2. Navigate to a list view other than the Recently Viewed list view.
    
    Because the All Shifts list view can have a huge number of shifts, we recommend that you create a custom list view. For example, create a list view that filters by service territory and other criteria. Click the dropdown menu next to the list view name, and select the list view that contains the shifts that you want to see.
3. To show shifts in the schedule view, click ![table icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/shift_scheduling/shifts_table_icon.png) and select ![Calendar and downward arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/shift_scheduling/schedule_icon.png).
    
    ![Six shift buttons and New button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/shift_scheduling/shift_icons.png)
    
    - To see a weekly calendar of shifts assigned to each job profile, click the **Shifts** tab.
    - To see a weekly calendar of shifts assigned to each service resource, click the **Resources** tab.
    
    The schedule view shows your shifts. A red pain icon indicates that the shift is non-standard. You can use colors to identify or highlight shifts. A horizontal color stripe on each shift also indicates shift status. You can't customize the status color-coding. The status colors are:
    
    - Tentative—orange
    - Published—blue
    - Confirmed—green
    
    ![Shift schedule view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/shift_scheduling/workforce_engagement_shift_schedule_view.png)

Keep these considerations in mind when you work with shifts.

- When you use get candidates, batch assignment, or mass shift update, the scheduling logic uses the time zone of the service territory. In the schedule view, to see shift assignments in the time zone of the resource, turn on **Territory Time Zone**. Turn it off to see the schedule in your time zone.
- On the Shifts tab, you can’t use the quick search box to filter.
- When you create custom list views, you can define logical expressions that filter your shifts; for example, `1 AND 2` where 1 is `Service Territory equals New York` and 2 is `Job Profile equals Financial Advisor`. The NOT operator isn’t supported when you define filter logic for shifts. If your filter logic uses NOT, we recommend adjusting the filter type instead, for example by using the `does not contain` operator.
- You can create a shift from the schedule view by hovering in an empty space and clicking **\+ New Shift**.

## View Your Shift Schedule

How support reps view shift assignments depends on whether they’re using Shift Scheduling or Workforce Engagement.

In Workforce Engagement, support reps can see their shift assignments in Agent Home. In Shift Scheduling, a support rep can view assigned shifts from their Service Resource record.

1. Open **Service Resources** in the App Launcher.
2. Click to open your service resource.
3. Click **Related**.
4. Open the **Shifts** related list.