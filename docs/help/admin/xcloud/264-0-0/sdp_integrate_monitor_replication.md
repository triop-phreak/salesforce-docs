---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4bf052f7644c6a9d346dd5ca0a70c6471a4639f3d0aeb26cee55ccf1b8a275b
title: Monitor a Data Sync Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_monitor_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_monitor_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 439caf76a0bf63f942f90b09e3d1722f975108587d37bed8cbad1501dd095542
description: Monitor the progress of Salesforce Data Pipelines data syncs in Data Manager.
products:
  - Cross Cloud
release: "264"
---
# Monitor a Data Sync Job

Monitor the progress of Salesforce Data Pipelines data syncs in Data Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20116e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20116e49 ">To monitor sync:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20116e49 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Jobs Monitor** tab to display the list of jobs. Data sync jobs are marked with (Replication).
2. Click ![Refresh Job button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_refreshjobs_icon.png) to see the latest job status. Each job can have one of these statuses.
    
     
    | Status | Description |
    | --- | --- |
    | Running | The job is running. |
    | Failed | The job failed. |
    | Successful | The job was completed successfully. |
    | Warning | The job was completed, but some rows failed. |
    | Queued | The job is waiting for other jobs to complete before it runs. |
3. For details about a job, click the job ID.
    
    For jobs with Warning or Failed statuses, you can get more information on the Job Details page.
    
    1. Click the status icon at the top of the details page to get an overview of the issue(s).
    2. For specific rows, click each status icon to get a more detailed message.
        
        When available, you can download error logs from these detailed row messages.