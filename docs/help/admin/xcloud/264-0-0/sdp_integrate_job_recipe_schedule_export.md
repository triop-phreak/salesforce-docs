---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f10d4904f2e6b8438bbd0be76a74329982989b25569d80ab92172990e4c2a4
title: Export a Recipe Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_schedule_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_schedule_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2b21473d6a864e624e7f6c112cf627d4cf12af34905512521a6a1308c38a3d
description: Export your Salesforce Data Pipelines recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.
products:
  - Cross Cloud
release: "264"
---
# Export a Recipe Schedule

Export your Salesforce Data Pipelines recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32272e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32272e66 ">To schedule a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32272e66 ">Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Analytics, and then select **Settings**.
2. Select **Allow users to export recipe schedules** and then save your changes.
3. In Data Manager, select the Recipes tab.
4. Click the dropdown ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_recipe_actions_button.png) to the right of the recipe name, and select **Export Schedule**.
    
    ![The Export Schedule option in the recipe action dropdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_recipe_export_schedule.png)
    
    This exports the schedule in ICS format to your default browser download folder. Open the ICS file to add it to your calendar.