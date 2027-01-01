---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff2f26249e02fdfea6900f6ac84ba8e23cf21f0e18ae06e7f0ae82415b47bc15
title: Run a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_data_prep_recipe_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_data_prep_recipe_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae8a1dc0ee2bfcfd9beaeb0092a4c53e145770b0c05866b6afff63807e729aa
description: Run a Salesforce Data Pipelines recipe for the first time to create the dataset it defines. Run a recipe again to update the dataset with the latest synced data. You can run a recipe manually or on a schedule.
products:
  - Cross Cloud
release: "264"
---
# Run a Recipe

Run a Salesforce Data Pipelines recipe for the first time to create the dataset it defines. Run a recipe again to update the dataset with the latest synced data. You can run a recipe manually or on a schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10042e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10042e49 ">To create a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10042e49 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10042e49 ">To view a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10042e49 ">View Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

- **[Run a Recipe Manually](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_run.htm&release=264.0.0&type=5)**  
    Run a Salesforce Data Pipelines recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
- **[Schedule a Recipe to Run Automatically](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_schedule.htm&release=264.0.0&type=5)**  
    You can schedule a Salesforce Data Pipelines recipe to run at a specific time or after an event. Use time-based scheduling to ensure that fresh data is available by a particular time or to run the job during non-business hours. You can schedule a recipe to run hourly, weekly, monthly, or on specific days of the week or dates. Use event-based scheduling to run a recipe after the sync runs to ensure that datasets include the latest data. If you split data prep across multiple recipes, use event-based scheduling to chain these recipes together to obtain the desired outcome automatically.
- **[Export a Recipe Schedule](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_schedule_export.htm&release=264.0.0&type=5)**  
    Export your Salesforce Data Pipelines recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.
- **[Monitor a Recipe Job](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_monitor.htm&release=264.0.0&type=5)**  
    The Jobs subtab on the Monitor tab shows the status of Salesforce Data Pipelines data sync and recipe jobs. You can view error messages about a job, view the run-time details about every transformation that is processed, and monitor the number of jobs remaining from your org’s 24-hour limit.
- **[Use the Recipe Inspector](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_inspector.htm&release=264.0.0&type=5)**  
    Use the Salesforce Data Pipelines recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.
- **[Set Recipe Notifications](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_notifications.htm&release=264.0.0&type=5)**  
    Set recipe notifications to receive an email notification when a Salesforce Data Pipelines recipe job finishes. You can receive notifications for warnings, failures, and completions. You can also set an elapsed time notification to notify you when a recipe is still running after a specified length of time.
- **[Download and Upload Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_upload_download.htm&release=264.0.0&type=5)**  
    Download and upload your recipe as a JSON file.