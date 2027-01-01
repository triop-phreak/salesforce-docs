---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac7a62527cc2986001ad3c6840225599d426e0d58a30bf0de30367ad8bdd324b
title: Create Shifts in Bulk from a Capacity Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_shifts_from_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shifts_from_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c133a40d6e24c07f485444504f16df5b2e73ca1e457312b846665d3d35e8493
description: In Workforce Engagement, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one-by-one and tracking how many you still need.
products:
  - Service Cloud
release: "264"
---
# Create Shifts in Bulk from a Capacity Plan

In Workforce Engagement, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one-by-one and tracking how many you still need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140174e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140174e58 ">To create shifts from a capacity plan in Workforce Engagement:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140174e58 ">Workforce Engagement Planner</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Workforce Engagement is scheduled for retirement. See [Workforce Engagement Retirement](https://help.salesforce.com/s/articleView?id=000395130&type=1&language=en_US).

You can create shifts from capacity plans only in Workforce Engagement. Shift Scheduling doesn’t include capacity planning.

When you create a capacity plan, we analyze your forecast and develop a plan based on the shift templates that you defined. We update plan status when our calculations are completed. On a short-term capacity plan, you can click **Create Shifts** to add the remaining shifts that you need directly from the plan.

When you click **Create Shifts** on a short-term plan, we consider existing shifts and shift templates and only create the shift deficit: the Required - Available shifts. For example, if 100 shifts are required and 10 shifts exist for the same service territory, job profile, and date range, the process creates 90 shifts.

Make sure that your shift templates meet these requirements.

- Shift templates must have a duration of at least 1 hour.
- Start and end times must start and end on a quarter hour. For example, 10:00, 10:15, 10:30, and 10:45 are valid times.
- If you change shift templates after a plan is created, Workforce Engagement can’t create shifts from it. Specifically, if a template’s start time, end time, or job profile changes, you can’t create shifts.

1. From the App Launcher, open **Capacity Plans**.
2. To open a plan, click its name.
    
    After we complete shift calculations on a short-term plan, **Create Shifts** appears on the capacity plan record home. The button remains visible depending on the shift creation process and plan status.
    
    | Process Status | Shift Creation Status | Create Shifts Visible? | User Action |
    | --- | --- | --- | --- |
    | Ready | Ready | Yes | Users can create shifts for the capacity plan. |
    | Running | In Progress | No | Users can wait until the process state and shift creation status change. To get the latest state and status, refresh the page. |
    | Failed | Failed | Yes | Users can retry by clicking **Create Shifts** again. Check that the shift template is still active, and that its start and end times and associated job profile didn't change after the plan was created. Revert any changes and try creating shifts again. If you can’t revert the changes, create another plan and create shifts from it. |
    | Finished Successfully | Completed | No | The selected plan already has shifts. |
3. To create shifts based on your short-term capacity plan, click **Create Shifts**.
4. Click **Create** to confirm.
    
    Shift creation status changes from Ready to In Progress and **Create Shifts** disappears.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note It can take some time for shift creation to finish. Refresh the page periodically for an updated status.
    
    If the shift creation process fails, creation status changes to Failed and **Create Shifts** reappears. You can try again to create shifts.
    
    When the process finishes successfully, shift creation status changes to Completed. **Create Shifts** disappears because all required shifts for the plan have been created.

After you create shifts from your short-term plan, you can assign or view them from the Shift Manager scheduler view.