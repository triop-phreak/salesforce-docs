---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5da68573bc79663a02a6000d39d1a971f3aeb7a26bd82734974e281f927544b1
title: Run a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9767db967ea661b5525434889ab94af2da1f5a080984ca3f465b1be7f2b3d0f9
description: Run a CRM Analytics recipe for the first time to create the dataset it defines. Run a recipe again to update the dataset with the latest synced data. You can run a recipe manually or on a schedule.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Run a Recipe

Run a CRM Analytics recipe for the first time to create the dataset it defines. Run a recipe again to update the dataset with the latest synced data. You can run a recipe manually or on a schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156113e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156113e47 ">To create a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156113e47 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

- **[Run a Recipe Manually](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_run.htm&release=264.0.0&type=5)**  
    Run a CRM Analytics recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
- **[Schedule a Recipe to Run Automatically](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_schedule.htm&release=264.0.0&type=5)**  
    You can schedule a CRM Analytics recipe to run at a specific time or after an event. Use time-based scheduling to ensure that fresh data is available by a particular time or to run the job during non-business hours. You can schedule a recipe to run hourly, weekly, monthly, or on specific days of the week or dates. Use event-based scheduling to run a recipe after the sync runs to ensure that datasets include the latest data. If you split data prep across multiple recipes, use event-based scheduling to chain these recipes together to obtain the desired outcome automatically.
- **[Export a Recipe Schedule](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_schedule_export.htm&release=264.0.0&type=5)**  
    Export your CRM Analytics recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.
- **[Monitor a Recipe Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_monitor.htm&release=264.0.0&type=5)**  
    The Jobs subtab on the Monitor tab shows the status of data sync and recipe CRM Analytics jobs. You can view error messages about a job, view the run-time details about every transformation that is processed, and monitor the number of jobs remaining from your org’s 24-hour limit.
- **[Use the Recipe Inspector](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_inspector.htm&release=264.0.0&type=5)**  
    Use the CRM Analytics recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.
- **[Set Recipe Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_notifications.htm&release=264.0.0&type=5)**  
    Get notified when your scheduled recipe runs.
- **[Download and Upload Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_upload_download.htm&release=264.0.0&type=5)**  
    Download and upload your recipe as a JSON file.