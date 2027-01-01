---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ee9e9f4bcff186695113673dbdb4626db2a52a4fec5d6ac2f81a9b310a45919
title: Now
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_now.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_now.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3fc5459da3dfa4a8987efcc518dd7c4e3b6fd87dc4908a0fa64742fe5fdfeae
description: In Salesforce Data Pipelines, create a column in a Data Prep recipe that displays the current date and time in a specified format.
products:
  - Cross Cloud
release: "264"
---
# Now

In Salesforce Data Pipelines, create a column in a Data Prep recipe that displays the current date and time in a specified format.

### Required Editions

## Now

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29259e44">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29259e44 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29259e44 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

This transformation works without interacting with any other columns.

1. In a Transform node of a Data Prep recipe, select the Formula button (![Formula button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_formula.png)) in the Transform toolbar.
2. Select **Now**.
3. Select the date format.![The Now menu appears when you select Now.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_now.png)
4. Optionally, change the label of the column that stores the Now data in the Column Label field.
5. Click **Apply** to add the transformation to the Transform node.
    
    The Preview tab shows the new Now column.
    
    ![Preview shows the new Now column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_now_column.png)
6. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
7. Save the recipe.

The Now option uses the date and time when the recipe last ran, based on UTC timezone.