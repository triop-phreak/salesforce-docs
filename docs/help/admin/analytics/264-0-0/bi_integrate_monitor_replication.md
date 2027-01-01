---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db988213dc239c6d09020a827c10b244015c87f3dbf74586ac23a936760980bd
title: Monitor a Data Sync Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_monitor_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_monitor_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ff320436e34417f8e8c64699b7ed81d91cb3e7b754e52d7e58e102b200dabc2
description: Monitor the progress of CRM Analytics data syncs in Data Manager.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor a Data Sync Job

Monitor the progress of CRM Analytics data syncs in Data Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69812e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69812e49 ">To monitor sync:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69812e49 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Jobs Monitor** tab to display the list of jobs. Data sync jobs are marked with (Replication).
2. Click ![Refresh Job button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_refreshjobs_icon.png) to see the latest job status. Each job can have one of these statuses.
    
     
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

#### See Also

- [Why are my data sync and recipe runs getting canceled?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_cascade.htm&release=264.0.0&type=5 "Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.")