---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30a0393fb8c07876a8cf01c34c2c42361832b14eba25946e0d03d1dbd4b694c5
title: Run a Recipe Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69c2dfc303f6762666574c06f953bd4e3694a1b768b4b5ac4ebb9bba911cc546
description: Run a Salesforce Data Pipelines recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
products:
  - Cross Cloud
release: "264"
---
# Run a Recipe Manually

Run a Salesforce Data Pipelines recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31847e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31847e49 ">To create a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31847e49 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

1. In data manager, click the **Recipes** tab.
2. Click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) to the right of the recipe name you want to run, and select **Run Now**.

#### See Also

- [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_create.htm&release=264.0.0&type=5 "Use a Data Prep recipe in Salesforce Data Pipelines to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.")