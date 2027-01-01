---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c609d114d1bd7dccc7cbbed1e433bbf74c7f6f9367fd8f0c17f09f0f68cb3ae
title: Monitor a Recipe Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_recipe_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e4259c679d05ec98cbe7f19871fe92f5ef8c8eb80e14b5e365d540758ab0d37
description: The Jobs subtab on the Monitor tab shows the status of data sync and recipe CRM Analytics jobs. You can view error messages about a job, view the run-time details about every transformation that is processed, and monitor the number of jobs remaining from your org’s 24-hour limit.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor a Recipe Job

The Jobs subtab on the Monitor tab shows the status of data sync and recipe CRM Analytics jobs. You can view error messages about a job, view the run-time details about every transformation that is processed, and monitor the number of jobs remaining from your org’s 24-hour limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164406e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164406e47 ">To monitor a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164406e47 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Jobs Monitor** tab.
2. Click ![Refresh Job button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_refreshjobs_icon.png) to see the latest status of a job. Each job can have one of these statuses.
    
     
    | Status | Description |
    | --- | --- |
    | Running | The job is running |
    | Failed | The job failed. |
    | Successful | The job completed successfully. |
    | Warning | The job completed successfully, but some rows failed. |
    | Queued | The job is waiting for other jobs to complete before it runs. |
3. If the job fails or completes with a warning, open the job to see which rows have warnings. Click the warning icon in the rows' status column, then **Job Details**, to download a log with more information.
4. If there’s a problem with the recipe logic, edit the recipe and then run it again.
5. To get details about a running job, like progress, who started it, or why it was canceled, click the job ID.

#### See Also

- [Set Recipe Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_notifications.htm&release=264.0.0&type=5 "Get notified when your scheduled recipe runs.")