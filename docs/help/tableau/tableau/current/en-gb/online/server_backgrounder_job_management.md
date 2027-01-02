---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee811adbffbaad162cb163f11528b6e9a7c1d5e8cfd34fb963fbf5dc1bcfedf8
title: Managing Background Jobs in Tableau Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/en-gb/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 536ea2ce6e0f1234e834c514e140da586afb55a24b65c07a8278b8bd6f084a51
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Managing Background Jobs in Tableau Cloud

In Tableau Cloud, users can schedule extract refreshes, subscriptions or flows to run periodically. These scheduled items are referred to as **Tasks**. The Backgrounder process initiates unique instances of these tasks to run them at the scheduled time. The unique instances of the tasks that are initiated as a result are referred to as **Jobs**. Jobs are also created for runs that are initiated manually, by selecting **Run Now** in the web interface, programmatically through REST API, or tabcmd commands.

For example, an extract refresh task is created to run daily at 9 AM. This is an extract refresh task, and every day at 9 AM, a job will be created for the Backgrounder to run.

Running all these jobs can mean that Backgrounder uses a lot of resources at various times during the day. Using the Job Management feature, Site administrators can get more details on these jobs that happen in their Site, and take action on those jobs to better manage resource usage.

The **Run Now** settings on the **General** settings page also allows you to manage your resources by either allowing or blocking users from running jobs manually. By default, this option is selected to allow users to run jobs manually. Untick the box to prevent users from running jobs manually.

The Jobs page which contains the information about jobs can be accessed by navigating to the **Existing Tasks** menu of the left navigation menu.

**Note:** Information about jobs can only be viewed by site administrators.

## Overview

This topic describes how to view and understand the information displayed in the Jobs page.

Your Tableau Cloud site comes with capacity to support all your users’ analytic needs. A site’s capacity includes capacity for storage and tasks that need to be performed on the site for extracts, metrics, subscriptions and flows. (The legacy Metrics feature was retired in February 2024 for Tableau Cloud and in Tableau Server version 2024.2. For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-gb/metrics_create.htm).) The jobs page allows you to monitor the tasks for your Tableau Cloud site. For more information on site capacity, see [Tableau Cloud Capacity](https://help.tableau.com/current/online/en-gb/to_site_capacity.htm).

At the top of the page, there are high-level statistics for the number of **Failed**, **Completed** and **Cancelled** jobs within the past 24 hours. Applying filters does not change these values.

![Jobs page table displaying job IDs, statuses, task types and run times.](/tableau/current/en-gb/online/en-gb/Img/jobs_page.png)

For each job generated, there is a Job ID, the status of that job, the priority, the type of task that the job was generated from, the content associated with the job, the current run time – if the job is in-progress, current queue time – if queued, as well as the average run time, and average queue time.

Select a name in the **Content** column to go to that content’s page. If the content was deleted, the **Content** column doesn’t show a name or link.

**Note:** The priority for tasks and schedules can't be adjusted in Tableau Cloud.

Tableau records historical run times and queue times to compute the average run times and average queue times. Both average run times and average queue times are calculated as weighted averages using the following formula: ((current run time or queue time average x 4) + most recent run time or queue time)/5.

For more information about a job and its task, select the Job ID to open the Task Details page. You can also use the Job ID to find the job in admin views.

### Task Details

Starting in October 2026, the **Task Details** page shows information about a job’s task and run history from the past 30 days. Use it to confirm that a task is running as expected. If something goes wrong, you can find out why a job failed and who owns the content, or spot patterns like repeated failures or longer queue times.

You can open the **Task Details** page from the Jobs page in two ways:

- Select a Job ID.
- Select the ellipses next to the Job ID, and then select **View Details**.

**Note:** If the content associated with a job was deleted, selecting the Job ID opens a dialog instead of the Task Details page.

![A Task Details page displaying task settings and a job run history table.](/tableau/current/en-gb/online/en-gb/Img/task_details.png)

At the top of the page, you can see information about the task:

- **Content**: The content associated with the task. Select the name to go to the content’s page.
- **Content owner**: The user who owns the content.
- **Project**: The project that contains the content.
- **Site**: The site that contains the content.
- **Last successful run**: The date and time the task last ran successfully.
- **Next run date and time**: The date and time the task is next scheduled to run.
- **Average run time**: The average time the task’s jobs take to run, calculated as a weighted average of the task’s recent jobs.
- **Average queue time**: The average time the task’s jobs wait in the queue before they start, calculated the same way as average run time.
- **Task type**: The kind of task, such as an extract refresh, subscription or flow.
- **Schedule**: How often the task runs, including the time and time zone.
- **Priority**: The task’s priority. Lower numbers have higher priority.
- **Task creator**: The user who created the task.

The **Job Run History** section lists each job that the task generated in the past 30 days, with the most recent job first. Scroll down to load older jobs. For each job, you can see:

- **Job ID**: The job’s ID number. Use it to find the job in admin views.
- **Job LUID**: The job’s unique identifier. Use it to refer to the job in the REST API.
- **Status**: The job’s status, such as Completed, Failed or Cancelled.
- **Details**: Messages about the job. For example, a subscription job shows how many views were sent successfully. Other messages include a failure reason, a delay message or the reason the job was cancelled.
- **Bridge**: For Bridge refresh jobs, the Bridge pool and client that the job ran on.
- **Scheduled At**: The date and time the job was scheduled to run.
- **Started At**: The date and time the job started running.
- **Completed At**: The date and time the job finished.
- **Queue Time**: The time the job waited in the queue before it started.
- **Run Time**: The time the job took to run.

### Task Types

There are several types of tasks:

- Extracts: Includes extract creation, incremental extract refreshes and full extract refreshes. Extracts can run on a schedule or manually with **Run Now**.
    
    - Bridge Refresh: Includes full and incremental extract refreshes that use Cloud schedules. For more information, see [About Bridge Refresh jobs](#bridge).
- Subscriptions: Includes subscriptions for workbooks and views. Subscriptions can run on a schedule or when data refreshes. For more information, see [Create a Subscription to a View or Workbook](https://help.tableau.com/current/online/en-gb/subscribe_user.htm).
- Flow: Includes scheduled flows and manual flow runs. See [Job runtime capacity](https://help.tableau.com/current/online/en-gb/to_site_capacity.htm) for information about the maximum runtime for flows and [Concurrent jobs capacity](https://help.tableau.com/current/online/en-gb/to_site_capacity.htm) for capacity limits when running concurrent flow jobs. Scheduling more flows than the number of resource blocks you have can result in an error. See the Knowledge Base article [Flow Job Pending](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=en-gb) for more information.
- Encryption: Includes the following:
    
    - Extract encryption and decryption
    - Flow encryption and decryption
    - Re-key extracts and flows

### Filters

You can filter to see only certain jobs. The available filters are by Job Status type, Task Type and Time Range. For the Time Range filter, you can choose from past one to 24 hours, in four hour increments.

## Cancelling Jobs

Extract refreshes, subscriptions and flow run jobs can be cancelled. You can only cancel one job at a time, and selecting multiple jobs at one time for cancellation is not supported.

When you cancel a job, an email with the time the job was cancelled, the affected content and the time the job ran before being cancelled is sent to the recipients that you select in the **Cancel Job** dialog box . In addition, you can add your customised notes to be included in the email.

If you do not select any recipients, the job will be cancelled, but no email will be sent.

To cancel a job, select the ellipses next to the Job ID, and then use the dialog to cancel the job:

![Cancel button.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_cancel.png)

## Status

There are seven types of status that jobs can be in, and hovering over each status will display more relevant information.

- **Completed:** This job shows as **Completed successfully** and you can see the time when the job completed in the tooltip that is displayed when you hover over the status.
    
    ![A green tick appears next to the word "Completed".](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_completed.png)
    
    ![A message indicates that a job was successfully completed on 13 June 2019 at 10:23 AM.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_completed_tootip.png)
- **In Progress:** This job shows as **In Progress**. A time for how long the job has been running for is displayed in the tooltip when you hover over the status.
    
    ![In-progress icon.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_inprogress.png)
    
    ![A tooltip showing the in-progress job run time.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_inprogress_tooltip.png)
- **In Progress:** This job is **In Progress**, but is **running late**. Tableau keeps track of the average run times for the same job, and if the current run time is longer than the average run time, then it is considered running late. Times for how much longer than average the job has been running and its average run time is provided in the tooltip that is displayed when you hover over the status.
    
    ![In-progress icon indicating a longer job run time than previous runs.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_late.png)
    
    ![A tooltip showing the in-progress job run time that exceeds previous run times.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_late_tooltip.png)
- **Pending:** This job is currently **Pending**, waiting to be run when there is available Backgrounder capacity. A time for how long the job has been in the queue for is provided in the tooltip that is displayed when you hover over the status.
    
    ![Job Queued icon.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_queued.png)
    
    ![A tooltip showing the in-progress queue time.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_queued_tooltip.png)
- **Pending:** The flow cannot be run because the number of Resource Blocks is less than the number of flow you have scheduled and the site has reached its concurrency limit.
    
    ![Job Queued icon.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_queued.png)
    
    ![A notification stating that a queued job cannot run because the site reached its extract refresh concurrency limit.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_pending_flow.png)
- **Pending:** This job is currently **Pending**, but is **running late**. Tableau keeps track of the average queue times for the same job, and if the current queue time is longer than the average queue time then it is considered running late. Times for how much longer than average the job has been queued is provided in the tooltip that is displayed when you hover over the status.
    
    ![Job Queued icon indicating a longer queue time than previous runs.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_queued_late.png)
    
    ![A tooltip showing the in-progress queue time that exceeds previous queue times.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_queued_late_toolip.png)
- **Cancelled:** This job was **Cancelled** by a Site administrator. The time the job was cancelled and how long it ran for before cancellation is provided in the tooltip that is displayed when you hover over the status.
    
    ![A yellow exclamation mark and the word "Cancelled".](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_canceled.png)
    
    ![A message indicates that a job was cancelled on 11 June 2019 at 9:55 PM after running for 29.5 minutes.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_canceled_tooltip.png)
- **Failed:** This job is showing as **Failed**. The time when the job failed, how long it ran for before it failed, and why the job has failed is provided in the tooltip that is displayed when you hover over the status.
    
    ![A red exclamation mark next to the word "Failed".](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_failed.png)
    
    ![Message indicates that a job failed on 11 June 2019 at 4:23 AM after running for 51.6 minutes because of invalid credentials.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_failed_tooltip.png)
- **Suspended:** This job is showing as **Failed** with a pause icon. If the job fails 5 times consecutively, the job will be suspended. Suspended tasks are still available but Backgrounder will not create jobs for these tasks until they are resumed by the user.
    
    ![Job Suspended icon.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_suspended.png)
    
    ![A tooltip explaining that jobs can't run for suspended tasks.](/tableau/current/en-gb/online/en-gb/Img/backgrounder_job_suspended_details.png)

### About Bridge Refresh jobs

Although Bridge Refresh jobs can generate the same statuses as other job types, Bridge Refresh jobs differ in the following ways:

- **Cancelling jobs**: Bridge Refresh jobs can't be cancelled from the Jobs page. Instead, ensure that Bridge clients are configured with the appropriate timeout limit to prevent any misuse of refreshes. For more information, see [Change the Bridge Client Settings](https://help.tableau.com/current/online/en-gb/to_sync_change_computer_site.htm#timeout)
- **"Sent to Bridge" job status**: The refresh job was successfully sent to a Bridge client in the pool.
- **"Completed" job status**: The refresh completed successfully.
- **"Failed" job status**: If a refresh fails for whatever reason, the status changes to "Failed." The publisher (data source owner) is notified through an account alert and a failure email alert. These alerts provide the publisher troubleshooting steps to help resolve the issue.
- **Subscription and Bridge Refresh jobs**: Subscription jobs can't be initiated by completed Bridge Refresh jobs. This is because a completed Bridge Refresh job only indicates whether the refresh job was successfully sent to a Bridge client in the pool and not whether the refresh job was completed successfully.

**Notes:**

- Refresh jobs that originate from Bridge (legacy) schedules are not captured on the Jobs page. To monitor refresh jobs for Bridge (legacy) schedules, you can refer to the Bridge Extracts admin view. For more information, see [Bridge Extracts](https://help.tableau.com/current/online/en-gb/adminview_bridge_extract.htm).
- For troubleshooting Bridge errors you see on the Jobs page, see [Troubleshoot pooling](https://help.tableau.com/current/online/en-gb/to_enable_bridge_live_connections.htm#errors).

### Monitoring solutions for Data Connect and Tableau Bridge

Several monitoring solutions are available in Tableau Cloud to help you manage different monitoring scenarios for Data Connect and Tableau Bridge. All of these solutions are available to administrators by default. Admin Insights can be made available for other individuals if desired.

- Jobs page: Monitor real-time extract job status for jobs performed in the last 24 hours as described earlier in this topic.
- Administrative Views: Monitor real-time extract job status and performance. Includes recent job history for longer-term analysis. See [Find Admin Views](https://help.tableau.com/current/online/en-gb/adminview.htm).
- Admin Insights: Monitor job status and performance using Tableau Cloud data sources that are published in your environment. This data is updated daily and shows historical data for longer-term analysis. It can be shared with non-admin users if desired. See [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-gb/adminview_insights.htm).

For more information on how to use these tools and other best practices for deploying Data Connect and Bridge, download the whitepaper, [Accessing Your Private Network Data with Tableau Cloud – Best Practices for Data Connect and Tableau Bridge](https://www.tableau.com/en-gb/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).