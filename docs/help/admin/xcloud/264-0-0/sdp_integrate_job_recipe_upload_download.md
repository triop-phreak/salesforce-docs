---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01b6b439b581ff87bb4e75c99b634bc3415ddff50a735c94c63115d8fc8de714
title: Download and Upload Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_job_recipe_upload_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_job_recipe_upload_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2908848b2e7519e47882126dee11d4f25d2e6f731d305f13004fe82bc7fd8310
description: Download and upload your recipe as a JSON file.
products:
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29866e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29866e72 ">To download or upload a recipe</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29866e72 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Only upload recipe JSON files if you’re an experienced user. Uploading an invalid JSON file can break the recipe, making it unable to render in the recipe editor.

1. In Data Manager, select the **Recipes** tab.
2. Click the dropdown ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/salesforce_data_pipelines/images/sdp_recipe_actions_button.png) to the right of the recipe name, and select **Download** or **Upload**.
3. Selecting **Download** exports the recipe as `JSON` to your default browser download folder.
4. Selecting **Upload** prompts you about overwriting the existing recipe.
    1. Click **Continue** to proceed.
    2. Use the folder explorer to select the recipe `JSON` file to upload and click **Open**.
        
        If the file fails to upload, the recipe isn't overwritten.