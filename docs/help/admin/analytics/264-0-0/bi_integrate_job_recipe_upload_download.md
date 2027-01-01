---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b206d0109ba41131032c2ad14cbd9309dca9d943361afb7b62188bc83702af84
title: Download and Upload Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_recipe_upload_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_upload_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e0fc0315aa1cf31ffcef507cb1dca90288624b51f0c0e4aeffccb0e2a4d6e8
description: Download and upload your recipe as a JSON file.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Download and Upload Recipes

Download and upload your recipe as a JSON file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88401e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88401e70 ">To download or upload a recipe</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88401e70 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Only upload recipe JSON files if you’re an experienced user. Uploading an invalid JSON file can break the recipe, making it unable to render in the recipe editor.

1. In Data Manager, click the **Recipes** tab.
2. Click the dropdown ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_recipe_actions_button.png) to the right of the recipe name, and select **Download** or **Upload**.
3. Selecting **Download** exports the recipe as `JSON` to your default browser download folder.
4. Selecting **Upload** prompts you about overwriting the existing recipe.
    1. Click **Continue** to proceed.
    2. Use the folder explorer to select the recipe `JSON` file to upload and click **Open**.
        
        If the file fails to upload, the recipe isn't overwritten.