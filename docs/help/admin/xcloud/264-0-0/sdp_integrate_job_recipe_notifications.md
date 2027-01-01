---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd1fbe543e9b524709947410ac34fcd67d6aa183dd41dd7f459e7dbc3ae12faa
title: Set Recipe Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 475bf6cce53bec0d66b0ab0301685472a3c6e54853157e4d3f81cbf3fd7ddf6b
description: Set recipe notifications to receive an email notification when a Salesforce Data Pipelines recipe job finishes. You can receive notifications for warnings, failures, and completions. You can also set an elapsed time notification to notify you when a recipe is still running after a specified length of time.
products:
  - Cross Cloud
release: "264"
---
# Set Recipe Notifications

Set recipe notifications to receive an email notification when a Salesforce Data Pipelines recipe job finishes. You can receive notifications for warnings, failures, and completions. You can also set an elapsed time notification to notify you when a recipe is still running after a specified length of time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4440e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4440e49 ">To set a recipe notification:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4440e49 ">Edit CRM Analytics Dataflows, Edit Dataset Recipes, OR View Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Recipes** tab.
2. Click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the recipe name, and select **Notification**.
3. In the Notify Me About picklist, select what you want to be notified about. **Warnings**, **Failures**, **No Events (Never)** or **All Events**.
4. To receive a notification when the run takes longer than the specified time, select **Elapsed time notification**, and then select the number of hours and minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note By default, email notifications are sent only to the person setting the notifications. Other users with the View Dataset Recipes, Edit CRM Analytics Dataflows or Edit Dataset Recipes permission can set up their own notifications.