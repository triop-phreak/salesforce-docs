---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15969b810205ab2faf780744bdb7487b84a7eb9a5e6caac8a846ea6962068086
title: Set Recipe Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_recipe_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 593fffa35260f627dfb7e62977c78fa046b9532196a2c97a985675f9c7eb570f
description: Get notified when your scheduled recipe runs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Recipe Notifications

Get notified when your scheduled recipe runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16003e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16003e47 ">To set a recipe notification:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16003e47 ">Edit CRM Analytics Dataflows, Edit Dataset Recipes, OR View Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Recipes** tab.
2. Click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the recipe name, and select **Notification**.
3. In the Notify Me About picklist, select what you want to be notified about. You can choose **Warnings**, **Failures**, **No Events (Never)** or **All Events**.
4. To receive a notification when the run takes longer than the specified time, select **Elapsed time notification**, and then select the number of hours and minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note By default, email notifications are sent only to the person setting the notifications. Other users with the Edit CRM Analytics Dataflows or Edit Dataset Recipes permission can set up their own notifications.