---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b00021bb9bd50d49c9f6a96dbbe2e527fa7f4c2239b3d48ab0212c34ad9b8477
title: Schedule Data Sync to Run Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_schedule_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_schedule_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c832ccc02d81ee92bdef6c94e7ad2aa972a56a7f571fd399f3f282cbb916ee1
description: To ensure that the latest source data is loaded into datasets, schedule data syncs to pull data into Salesforce Data Pipelines before the corresponding recipes. You schedule data sync for each connection, where all objects under the connection sync at the specified time, and not individual objects. To sync objects from the same data source on different intervals, create multiple connections to the data source, and set a unique schedule for each connection.
products:
  - Cross Cloud
release: "264"
---
# Schedule Data Sync to Run Automatically

To ensure that the latest source data is loaded into datasets, schedule data syncs to pull data into Salesforce Data Pipelines before the corresponding recipes. You schedule data sync for each connection, where all objects under the connection sync at the specified time, and not individual objects. To sync objects from the same data source on different intervals, create multiple connections to the data source, and set a unique schedule for each connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18908e48">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18908e48 ">To schedule sync:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18908e48 ">Edit CRM Analytics Dataflows</td>
        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Data sync jobs don’t count towards your daily recipe run limit. To ensure that sync completes before the recipe starts, use event-based scheduling for the recipe.

1. In data manager, click the **Connections** tab to display the list of objects enabled for sync grouped by connection.
2. Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the connection that you want to schedule, and select **Schedule**. The scheduler appears.
3. Select the time to run the recipe. You can schedule it to run by minute, hour, week, or month. Salesforce Data Pipelines runs the data sync according to the time zone of the user who set the schedule.
4. If you schedule the recipe to run by minute or hour, select **Stop schedule at a specific time** to stop the recipe from running after a certain time. For example, to restrict runs to office hours, set a job to start at 8:00 AM, run every hour, and stop at 6:00 PM.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note If you don’t select a time, the schedule stops adding data sync runs to the queue at 11:59 PM.
5. Click **Save**. Schedule information for the connection displays in the connection header.
6. Set the sync type for each object in the connection.
    - Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the object that you want to set the sync type for, and select **Edit Connection Mode**.
    - Choose from the following:
        1. **Incremental Sync** updates only rows that changed since the last sync. It’s the fastest option.
        2. **Periodic Full Sync** updates rows incrementally and periodically overwrites all rows with records in the Salesforce object.
        3. **Full Sync** updates all rows with records in the Salesforce object.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
            
            Note
            
            The API Type for the connector must be `BULKV2` for incremental and periodic full sync.
    - Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note When reviewing the results of an incremental sync job in Job Manager, the Rows in and Rows out values represent the total number of rows across all syncs.

Schedules for data sync, dataflow, and recipes are removed 30 days after the last save in Sandbox and Developer edition orgs, and 10 days after the last save in Trial orgs. Users subscribed to notifications receive an email when a schedule is removed. Set the schedule again at any time.

The scheduler provides details on who created or modified the schedule and when the schedule was created or last modified.

![The scheduler with audit information on when the schedule was last updated and by who.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_data_sync_schedule_audit.png)

When you deactivate a user who scheduled a data sync, the schedule is deleted and the data sync is unscheduled.