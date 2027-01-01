---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ec7ca9f80d64af648d5a32427f188afc8b8ccef9cba1f03d6abae43fdfbfbb
title: "Drop Columns Transformation: Drop Columns from the Recipe"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transformation_dropcolumns.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_dropcolumns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcbc0c73f76fbd4954e686fb0032b0c464afc30f192453762ffe8a456667cf10
description: In Salesforce Data Pipelines, Drop unwanted columns from a Data Prep recipe. For example, you can add a Drop Columns transformation after a Formula transformation to drop input columns used for a calculated column.
products:
  - Cross Cloud
release: "264"
---
# Drop Columns Transformation: Drop Columns from the Recipe

In Salesforce Data Pipelines, Drop unwanted columns from a Data Prep recipe. For example, you can add a Drop Columns transformation after a Formula transformation to drop input columns used for a calculated column.

### Required Editions

## Drop Columns Transformation: Drop Columns from the Recipe

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5154e44">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5154e44 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5154e44 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In a Transform node of a Data Prep recipe, select the column in the Preview tab.
2. In the Transform toolbar, click the Drop Columns button (![Drop Columns button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_dropColumns.png)).
    
    The dropped column appears in the Drop Columns step.
    
    ![The Drop Columns transform setup panel and preview.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_dropColumns_edit.png)
3. Alternatively, to keep the columns selected instead of removing them click **Keep**.
    
    ![The Drop Columns set up panel, showing Keep option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_dropColumns_keep.png)
4. To include additional columns, enter their label in the Select Columns to Drop/Keep field.
5. Click **Apply** to add the transformation to the Transform node.![The Steps panel shows the Drop Columns transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_dropColumns_step.png)
6. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
7. Save the recipe.

From this point forward, dropped columns can’t be used in recipe transformations and nodes. They also no longer appear in Preview.