---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de7face664951720808acfd559ecf54df9529d5b48b374f6dfce432526b51821
title: Monitoring Scheduled Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_monitoring_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_monitoring_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d83a529596263f7d12cc6ab191ad26b082cc14451e2a86ed2485cb91d4162137
description: The All Scheduled Jobs page lists all reporting snapshots, scheduled Apex jobs, and dashboards scheduled to refresh.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitoring Scheduled Jobs

The All Scheduled Jobs page lists all reporting snapshots, scheduled Apex jobs, and dashboards scheduled to refresh.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
                <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Reporting Snapshots and Dashboards
                aren’t available in <strong>Database.com</strong></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167551e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167551e84 ">To monitor scheduled jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167551e84 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

To view this page from Setup, enter Scheduled Jobs in the Quick Find box, then select **Scheduled Jobs**. Depending on your permissions, you can perform some or all of the following actions.

- View the percentage of the scheduled jobs used along with the allowed org limit.
- Click **Schedule Apex** to schedule an Apex job. Select **Schedule Builder** or **Cron Expression** to configure the job execution schedule.
- Perform these actions:
    
    - Click **Manage** to edit a scheduled job.
    - Click **Del** to permanently delete all instances of a scheduled job.
    - Click **Pause Job** or **Resume Job** to pause or resume a scheduled job.
- View the details of a scheduled job:
    
    - Name of the scheduled job
    - Name of the user who submitted the scheduled job
    - Date and time at which the scheduled job was originally submitted
    - Date and time at which the scheduled job started
    - Next date and time at which the scheduled job will run
    - Type of the scheduled job
    - CronTrigger ID of the scheduled job