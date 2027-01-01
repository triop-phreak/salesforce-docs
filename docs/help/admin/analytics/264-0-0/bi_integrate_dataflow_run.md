---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48eb2f776c39b9dc3e409d180996c17d671f0ec2f47758c7a5811c865507c45c
title: Run a Dataflow Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataflow_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflow_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62d1521d80cf00d689a52aabe3205885f91874a166c968ebc76fb011986c7f5
description: Run a dataflow for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Run a Dataflow Manually

Run a dataflow for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204674e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204674e47 ">To run a dataflow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204674e47 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. In CRM Analytics, click **Data Manager** in the left pane to open Data Manager.
    
    Data Manager opens to the Monitor tab with the Jobs view selected.
2. Click the **Dataflows & Recipes** tab.
    
    ![Start action in dataflow actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_start_action.png)
3. Click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the dataflow you want to run, and select **Run Now**.
    
    The dataflow job is added to the job queue. The **Start** action is grayed out while the dataflow job runs.
4. After the job completes, CRM Analytics sends an email notification to the user who created the dataflow.
    
    The email notification indicates whether the job completed successfully. It also shows job details like start time, end time, duration, and number of processed rows. If the job failed, the notification shows the reason for the failure.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If the dataflow creator is not an active user, the notification is sent to the user who last modified the dataflow schedule or definition file.
5. To stop a dataflow job that is currently running, click ![Stop Job button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_stopjob_icon.png) next to the job status.
    
    If you click **Start** to restart a stopped dataflow, the job starts over—the dataflow job does not resume from the point at which it was stopped.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note A dataflow automatically restarts if it is forcibly terminated by an external process like patches to the OS or Maestro, specifically bifrost.

You can monitor the dataflow job on the Monitor tab to determine when the dataflow completes. After the dataflow completes successfully, refresh the CRM Analytics home page to view the registered dataset.

#### See Also

- [Monitor a Dataflow Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_monitoring.htm&release=264.0.0&type=5 "In Data Manager, the Monitor's Dataflows tab shows status, start time, and duration of the last 10 dataflow jobs. It retains the last 7 days of job history. You can view error messages about each job, view the run-time details about every transformation that is processed, monitor the number of jobs remaining from your org’s 24-hour limit, and download error logs.")
- [CRM Anaytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&type=5&language=en_US)