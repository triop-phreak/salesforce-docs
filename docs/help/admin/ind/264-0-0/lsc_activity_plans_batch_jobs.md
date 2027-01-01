---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e660c6de0419ee5201a6731dc42fbb837a28f9d1c1800f5de57b6dbb69bf91e2
title: Batch Jobs for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee677d3c34b4913a5021e82310b8d15356e5ed4563396a0f06b33a0046a997e
description: Batch jobs are automated processes designed to update and manage multiple activity plan records efficiently. Save time, reduce the risk of manual errors, and maintain the integrity and reliability of activity plan data with these jobs. Make sure that all relevant records are updated consistently and accurately by either triggering a job immediately or scheduling it for later.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Activity Plans

Batch jobs are automated processes designed to update and manage multiple activity plan records efficiently. Save time, reduce the risk of manual errors, and maintain the integrity and reliability of activity plan data with these jobs. Make sure that all relevant records are updated consistently and accurately by either triggering a job immediately or scheduling it for later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can find the jobs in the Activity Plan Jobs and Working Days Jobs sections under Activity Plan in the Admin Console. For more information on how to run or schedule a job, see [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&type=5&language=en_US).

To help you with this task, this video shows how to configure activity plan jobs and general settings in the Admin Console.

If you aren’t able to watch the video in full screen mode, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Configure Activity Plan Jobs and General Settings](https://salesforce.vidyard.com/watch/EzkSjn6USjCxFQRFkTYc19).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123236e86">Job Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123236e89">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Validate Activity Plans</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Activates and deactivates an activity plan based on its time period. We recommend
              running it daily.</p>
            <ul>
              <li>Marks the activity plan as Active if the start date of the activity plan is on or before
                the current date.</li>

              <li>Marks the activity plan as Inactive if the end date of the activity plan is before the
                current date or if the start date is after the current date.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Update Activity Plan Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Processes plans that have passed their due dates, manages the transition between
              Employee Review and Manager Review stages, cleans up redundant or invalid plan data, such as
              Provider Activity Goal Measure and Provider Activity Goal records, and updates the plan’s
              status. We recommend running it daily.</p>
            <p style="margin-bottom:0;">The job runs if the activity plan status is Employee
              Review and the Assignee Due Date is before the current date or if the status is Manager
              Review and the Reviewer Due Date is before the current date.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Calculate Provider Activity Goal Measures</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Calculates the scheduled and submitted counts for all provider activity goal measures
              associated with an active activity plan. Updates the Total Scheduled Activity Value and Total
              Actual Activity Value fields for Provider Activity Goal Measures and Provider Activity Goals.
              We recommend running it hourly.</p>
            <p style="margin-bottom:0;">This job considers only active activity plans. Select a
              territory for running the job. To include inactive activity plans, go to the Inactive tab on
              the Job: Calculate Provider Activity Goal Measures window, select up to three inactive
              plans, and run the job.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Calculate Provider Activity Goal Measures for Shared Activity Plans</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Calculates the scheduled and submitted counts for all provider activity goal measures
              associated with active shared activity plans. We recommend running it hourly.</p>
            <ul>
              <li>Verifies all activities linked to the specified territories and activity plans, and
                retrieves the Provider Activity Goal Measure records.</li>

              <li>Updates the Total Scheduled Activity Value and Total Actual Activity Value fields for
                Provider Activity Goal Measures.</li>

              <li>Retrieves and updates the Provider Account Territory Information records that match the
                specified territory and account details.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Reset Provider Account Territory Information</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Resets the provider account territory information associated with inactive provider
              activity goals. We recommend running it daily.</p>
            <ul>
              <li>Identifies inactive Provider Activity Goal records with activity plan type Account Goal,
                Account Goal Shared, or Weighted Territory Goals.</li>

              <li>Filters Provider Account Territory Information records based on the linked account.</li>

              <li>Updates the configured fields in the Provider Account Territory Information records to
                null.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Job Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e86 ">Calculate Working Days</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123236e89 ">
            <p>Calculates the number of working days for all active activity plans, excluding those
              with the Account Goal Shared type. We recommend running it daily. For more information, see
              <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_working_days_calculation_for_activity_plans.htm&amp;release=264.0.0&amp;type=5" title="Define how working days are calculated for activity plans based on business hours, holidays, and Time Off Territory (TOT) events. These org-level settings define how TOT types are used for the working days calculation and ensure that they are included in the batch job used for recalculating working days.">Configure Working Days Calculation for Activity Plans</a>.
            </p>
            <ul>
              <li>Gets configuration details, such as Time Off Territory Settings, Working Days Config,
                and BusinessHours.</li>

              <li>Calculates the total possible working hours, and subtracts the hours for Time Off
                Territory (TOT) and holidays.</li>

              <li>Accounts for weekends, holidays, and different types of time off, including full days,
                partial days, and scheduled time slots.</li>

              <li>Updates the Working Day Count field for the Activity Plan records, rounding to the
                nearest 0.5 day.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>