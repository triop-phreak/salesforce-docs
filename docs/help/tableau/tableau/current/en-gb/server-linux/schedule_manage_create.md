---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3276210563fcc2fd9a495ef0938431e17ff7ddeab7b5ff3728d04041471d174a
title: Create or Modify a Schedule
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74bb6f809ca501e3703792ffed58f5f1a3442119b3bae7db36af4ae58f12f83a
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Create or Modify a Schedule

The Schedules page is accessible only by Tableau Server Administrators. It shows a list of schedules, including their name, type, what they’re for (scope), the number of tasks, behaviour (concurrent or serial processing) and when they are scheduled to run.

**Note**: If you enable custom schedules for subscriptions on one or more sites, users will control schedules for their subscriptions on those sites. To learn more, see [Enable Custom Schedules for Subscriptions](https://help.tableau.com/current/server-linux/en-gb/schedule_enable_custom.htm).

## To create a new schedule

1. In a site, click Schedules.
2. Click **New Schedule**.

![A create schedule dialog box with site status, analysis and settings. A list of site status options includes backgrounder dashboard, stats for unused content and login-based licence usage.](/tableau/current/en-gb/server-linux/en-gb/Img/new-schedule-create.png)

4. Specify a descriptive Name for the schedule.
5. Select a **Task type** the schedule will handle—refreshing extracts, running flows, or delivering subscriptions.
6. You must define a priority from 1 to 100, where 1 is the highest priority. This is the priority that will be assigned to the tasks by default. If two tasks are pending in the queue, the backgrounder will evaluate the task priority for extract refreshes and flows, and the schedule priority for subscriptions to determine which one runs first. For more information, see [How Scheduled Server Jobs are Prioritised](https://help.tableau.com/current/server-linux/en-gb/task_prioritization.htm).
7. Execution: choose whether a schedule will run in parallel or serially. Schedules that run in parallel run on all available backgrounder processes so that they can complete faster.
    
    **Note:** Schedules for the same workbook will always run serially, even if you set this option to parallel.
8. Finish defining the schedule. You can define an hourly, daily, weekly or monthly schedule. The **Frequency** is populated automatically based on the selections you make.
    
    ![A navigation menu with site status, analysis and settings. A list of site status options includes backgrounder dashboard, stats for unused content and login-based licence usage.](/tableau/current/en-gb/server-linux/en-gb/Img/new-schedule-monthly.png)
9. Click Create.

## To modify an existing schedule

1. Navigate to the Schedules page.
2. Select an existing schedule, click the Actions drop-down arrow, and then select **Edit Settings**.
    
    ![A list of scheduled extract refreshes with option to edit settings, run now, rename or delete.](/tableau/current/en-gb/server-linux/en-gb/Img/sched8.png)
3. Finish editing the schedule, and click Save.

## Rules for Creating or Modifying Schedules

Following are rules you must follow when creating new or modifying existing schedules.

**Note:** If you have existing schedules that do not follow these rules, you must modify them accordingly. Not doing so, may result in unexpected behaviour and the tasks may not run at the scheduled time.

- Schedules that run every 15 or 30 minutes must have start and end times that are on the hour. Examples of on the hour: 5:00 a.m. to 6:00 a.m.

- Daily schedules on any recurrence must have the same start and end minute. For example, 10:35 am to 4:35 pm. The hour can be different. However, if the daily schedule is set to only happen once a day, it needs only a start time and not an end time.

## See also

[Manage Tasks](https://help.tableau.com/current/server-linux/en-gb/task.htm)

[Extract Refresh Schedules](https://help.tableau.com/current/server-linux/en-gb/publish.htm)

[Schedule Flow Tasks](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_schedule_flow_task.htm)