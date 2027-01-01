---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d83981c63b938f27503de1557489bc351f0057b5471f8f6038b5501a208a545a
title: Add or Subtract Days or Months
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_add_subtract_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_add_subtract_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b02c40b1a1667d3b8dd239ea59047a32ec1538a3f1e51eb65d4b0eb2df22a5a5
description: In Salesforce Data Pipelines, return the column date with the specified days or months added or removed.
products:
  - Cross Cloud
release: "264"
---
# Add or Subtract Days or Months

In Salesforce Data Pipelines, return the column date with the specified days or months added or removed.

### Required Editions

## Add or Subtract Days or Months

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3177e44">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3177e44 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3177e44 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In a Transform node of a Data Prep recipe, select one date column in the Preview tab.
2. Select the Formula button (![Formula button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_formula.png)) in the Transform toolbar.
3. Select **Add or Subtract Days or Months**.
4. Configure the transformation.
    
    ![Configure the Add or Subtract Days or Months function.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_date_difference.png)
    
    1. Start Date Column is automatically filled with the date column you previously chose. Cancel and restart to choose a different Start Date.
    2. Choose **Days** or **Months** to add or subtract.
    3. Select the number to add or subtract with the plus and minus buttons.
    4. Choose the date format of the output column.
5. Optionally, change the label of the column that stores the result data in the Column Label field.
6. Click **Apply** to add the transformation to the Transform node.
    
    The Preview tab shows the new calculated date column.
    
    ![Preview shows the new calculated date column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_calculated_date_outcome.png)
7. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
8. Save the recipe.