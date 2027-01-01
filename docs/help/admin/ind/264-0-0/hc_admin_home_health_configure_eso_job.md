---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdbdc81850899c26538b61cee13aa2a38db95f6885ed69f8af7e50cf3bba89cf
title: Set Up Recurring Jobs for Enhanced Scheduling and Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_configure_eso_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_configure_eso_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b003374acd0e46cc6349d51091855c696dee510ee66737d2bc2cb58ebf5f519b
description: Set up Enhanced Scheduling and Optimization jobs that run every day and optimize your field resource utilization. We recommend scheduling these jobs to run after business hours or right before the business day starts so that the optimization accounts for last-minute changes in scheduling.
products:
  - Health
release: "264"
---
# Set Up Recurring Jobs for Enhanced Scheduling and Optimization

Set up Enhanced Scheduling and Optimization jobs that run every day and optimize your field resource utilization. We recommend scheduling these jobs to run after business hours or right before the business day starts so that the optimization accounts for last-minute changes in scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125512e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125512e63 ">To update Field Service settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125512e63 ">Field Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Field Service Settings**.
2. Click **Optimization** and click **Scheduled Jobs**.
3. Click **New Job** and enter a name for the job you’re scheduling.
4. Set the **Automator Type** to **Optimization**.
5. Save your job.
6. Expand the job you created.
7. For **Frequency**, select **Recurring**.
8. Select the recurring frequency and recurring time based on your organization's requirements.
9. In the Effective Territories section, select the service territories that this job optimizes scheduling for.
10. Set an appropriate value for **Time Horizon in days**.
11. In **Scheduling Policy**, select the scheduling policy you want to use for resource assignment.
12. In **Email recipient user name** , enter the email address where you want to receive notifications about failed jobs.
13. Save your configurations and set the job to **Active**.

That’s it! You’re done setting up the enhanced scheduling and optimization job.