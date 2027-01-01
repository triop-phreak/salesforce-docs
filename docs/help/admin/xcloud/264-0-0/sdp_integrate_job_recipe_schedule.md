---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fec06ad5b0a48dbc103e37e85c3fb8667aae8e7f1ae7b6a84c08d82335abe890
title: Schedule a Recipe to Run Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 611dd610546e7c65495b6153a2ed6e8cb5ef362143258ad7e5cff6de704fc18d
description: You can schedule a Salesforce Data Pipelines recipe to run at a specific time or after an event. Use time-based scheduling to ensure that fresh data is available by a particular time or to run the job during non-business hours. You can schedule a recipe to run hourly, weekly, monthly, or on specific days of the week or dates. Use event-based scheduling to run a recipe after the sync runs to ensure that datasets include the latest data. If you split data prep across multiple recipes, use event-based scheduling to chain these recipes together to obtain the desired outcome automatically.
products:
  - Cross Cloud
release: "264"
---
# Schedule a Recipe to Run Automatically

You can schedule a Salesforce Data Pipelines recipe to run at a specific time or after an event. Use time-based scheduling to ensure that fresh data is available by a particular time or to run the job during non-business hours. You can schedule a recipe to run hourly, weekly, monthly, or on specific days of the week or dates. Use event-based scheduling to run a recipe after the sync runs to ensure that datasets include the latest data. If you split data prep across multiple recipes, use event-based scheduling to chain these recipes together to obtain the desired outcome automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30432e46">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30432e46 ">To run a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30432e46 ">Edit Dataset Recipes OR Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. In Data Manager, on the Recipes tab, click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) next to the recipe name, and select **Schedule**.
2. To run the recipe at a specific time, under Schedule Mode, select **Time-based**.
3. Select the time to run the recipe. The recipe runs according to the time zone of the user who set the schedule.
    
    If you have a CRM Analytics Plus license, you can set the schedule to run every 5, 15, 20, or 30 minutes. This feature isn’t available in sandbox orgs.
    
    If you schedule the recipe to run by minute or hour, select **Stop schedule at a specific time** to stop the schedule from adding more recipe runs to the queue after a certain time. For example, to restrict runs to office hours, set a job to start at 8:00 AM, run every hour, and stop at 5:00 PM.
    
    If you don’t select a time, the schedule stops adding recipe runs to the queue at 11:59 PM.
4. To schedule the recipe to run after its related data sync, external connection sync, CSV upload, or another recipe finishes, under Schedule Mode, select **Event-based**.
    1. Select the events to run the recipe schedule after. You can select one or more events. For example, if the recipe pulls data from the Salesforce Accounts and Opportunities objects and uses data from an external connection, select both **The Salesforce local syncs** and **The Salesforce external connection syncs**. ![The event-based schedule for a recipe with multiple events selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_schedule_eventbased_modal.png)
    2. If you select **The selected CSVs are updated or dataflow/recipes run**, choose the CSVs, recipes, or dataflows from the list to trigger this schedule. Use this option to wait for fresh data or to run another preceding recipe or dataflow first. You can make multiple selections of different types, but each selection increases the complexity of the schedule. Only recipe runs that were successful or completed with warnings trigger this schedule. Only CSVs that have been uploaded in the last 30 days are available in the list. If you don’t see a CSV you need, upload it again. The maximum dependent jobs for an event-based schedule is 5.
    3. An event-based schedule is triggered after a sync on objects from local Salesforce orgs, a sync on objects from external connections, and uploads from CSVs. When you use data from multiple connections in a recipe or dataflow, event-based scheduling runs after all the connected objects are synced. For example, if a local connection is scheduled to sync hourly and an external connection syncs daily, an event-based scheduled recipe using data from both runs daily.
        
        When using a single local connection, the job only waits for the objects used in the recipe to sync before it triggers the recipe to run. It doesn't wait for any unrelated objects to complete their data sync.
5. Click **Save**.

Schedules for data sync, dataflow, and recipes are removed 30 days after the last save in Sandbox and Developer edition orgs, and 10 days after the last save in Trial orgs. Users subscribed to notifications receive an email when a schedule is removed. Set the schedule again at any time. The scheduler provides details on who created or modified the schedule and when the schedule was created or last modified.

![The scheduler with audit information on when the schedule was last updated and by who.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_job_recipe_schedule_lastscheduled_audit.png)

If the schedule is deleted, the scheduler shows who unscheduled it and when. When you deactivate a user who scheduled a recipe, the recipe schedule is deleted and the recipe is unscheduled.

![The scheduler with audit information on who deleted the schedule and when.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_job_recipe_schedule_unscheduled_audit.png)

#### See Also

- [Why is my scheduled recipe not running as expected?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_event_based_scheduling.htm&release=264.0.0&type=5 "When recipes use scheduling, users can see unexpected results or sometimes no results at all. Here are some common reasons why your recipe might be having issues.")