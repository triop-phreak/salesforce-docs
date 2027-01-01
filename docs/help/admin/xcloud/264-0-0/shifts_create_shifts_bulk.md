---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17a5343491bb04c76271d5c8a230d4858bdb464393c275909801c497f2c1688f
title: Create Shifts in Bulk from a Capacity Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_shifts_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_shifts_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffb90bae7df8addf497be32a1683574f7ec213f082e4742080a661639ba1812d
description: In Frontline Workforce Management, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one by one and tracking how many you still need.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Shifts in Bulk from a Capacity Plan

In Frontline Workforce Management, you can add shifts that your short-term capacity plan predicts as necessary. You can schedule shifts quickly and accurately when you create them directly from your plan. No more cloning shifts one by one and tracking how many you still need.

You can create shifts from capacity plans only in Frontline Workforce Management. Shift Scheduling doesn't include capacity planning.

When you create a capacity plan, we analyze your forecast and develop a plan based on the shift templates that you defined. We update plan status when our calculations are completed. On a short-term capacity plan, you can click **Create Shifts** to add the remaining shifts that you need directly from the plan.

When you click **Create Shifts** on a short-term plan, we consider existing shifts and shift templates and only create the shift deficit: the required shifts minus the available shifts. For example, if 100 shifts are required and 10 shifts exist for the same service territory, job profile, and date range, the process creates 90 shifts.

Make sure that your shift templates meet these requirements.

- Shift templates must have a duration of at least 1 hour.
- Shift templates must start and end on the quarter hour. For example, 10:00, 10:15, 10:30, and 10:45 are valid times.
- If you change shift templates after a plan is created, Frontline Workforce Management can't create shifts from that plan. Specifically, if a template's start time, end time, or job profile changes, you can't create shifts.

1. From the App Launcher, open **Capacity Plans**.
2. To open a plan, click its name.
    
    After we complete shift calculations on a short-term plan, **Create Shifts** appears on the capacity plan record home. The button remains visible depending on the shift creation process and plan status.
    
       
    | Process Status | Shift Creation Status | Create Shifts Visible? | User Action |
    | --- | --- | --- | --- |
    | Ready | Ready | Yes | Users can create shifts for the capacity plan. |
    | Running | In Progress | No | Users can wait until the process status and shift creation status change. To get the latest statuses, refresh the page. |
    | Failed | Failed | Yes | Users can retry by clicking **Create Shifts** again. Check that the shift template is still active, and that its start and end times and associated job profile didn't change after the plan was created. Revert any changes and try creating shifts again. If you can't revert the changes, create another plan and create shifts from it. |
    | Finished Successfully | Completed | No | The selected plan already has shifts. |
3. To create shifts based on your short-term capacity plan, click **Create Shifts**.
4. Click **Create** to confirm.
    
    Shift creation status changes from Ready to In Progress and **Create Shifts** disappears.
5. Wait for shift creation to finish. If the process fails, the creation status changes to Failed and **Create Shifts** reappears so that you can try again.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-shift_management-264-0-0-production-enus/62ed1579-88c2-4f77-9eb3-c29f4ca6d9f0/images/icon_note.png)
    
    Note It can take some time for shift creation to finish. Refresh the page periodically for an updated status.
    
    When the process finishes successfully, shift creation status changes to Completed. **Create Shifts** disappears because all required shifts for the plan have been created.

After you create shifts from your short-term plan, you can assign or view them from the Schedule Manager.

#### See Also

- [Automate Resource Assignment with Bulk Tools](https://help.salesforce.com/s/articleView?id=xcloud.shifts_shift_sched_tools.htm&release=264.0.0&type=5 "The scheduling tools—Get Candidates, Batch Assign, and Mass Shift Update—help planners assign the right workers where and when they're needed.")