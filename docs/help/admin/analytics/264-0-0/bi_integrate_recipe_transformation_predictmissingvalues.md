---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 470c1a9a422d001b3bbdbe271ae46d29a46934ab47a055b4f6361fdbcaaa257d
title: "Predict Missing Values Transformation: Fill In Missing Values"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_transformation_predictmissingvalues.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_predictmissingvalues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5d8e9a70b7394d3e6c1f82e3b0194e198564d21e3fd4a81eeee1754cd7cd106
description: In CRM Analytic, use the Predict Missing Values transformation in a Data Prep recipe to complete your data by filling in missing values in a text column. CRM Analytics Intelligently predicts values based on values in other strongly correlated columns in your data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Predict Missing Values Transformation: Fill In Missing Values

In CRM Analytic, use the Predict Missing Values transformation in a Data Prep recipe to complete your data by filling in missing values in a text column. CRM Analytics Intelligently predicts values based on values in other strongly correlated columns in your data.

### Required Editions

## Predict Missing Values Transformation: Fill In Missing Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158724e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158724e39 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158724e39 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

Consider these limitations before using this feature.

- If there aren’t enough rows to make accurate predictions, CRM Analytics doesn’t insert predicted values.
- You can't apply transformations on predicted columns.
- Recipes that predict values can take longer to run.

1. In a Transform node of a Data Prep recipe, select the text (dimension) column with missing values in the Preview tab.
2. In the Transform toolbar, click the Predict Missing Values button (![Predict Missing Values button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_predictMissingValues.png)).![The Predict Missing Values panel is where you set up the transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_predictMissingValues_edit.png)
3. Select up to three text columns to use to predict the missing values for the selected column.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip To make an accurate prediction, each column must have less than 200 unique values. Also, verify that these predictive columns contain clean, quality data. For example, you have an Education predictive column that contains values such as “Bachelors Degree” and “Bachelors.” Use the bucket transformation to bucket field values with the same meaning. Then use the column with the clean data as a predictive column. For more information about bucketing, see Bucket Transformations (see the following link).
4. If needed, change the column label. This label appears as the column header in the dataset.
5. Click **Apply** to add the transformation to the Transform node.
    
    The preview shows the original column with the missing values and the new column with “Predict” at the end of the header. The preview shows “Prediction TBD” for predicted values in the new column. The predicted values don’t appear until after you run the recipe.
    
    ![The new predict column shows "Prediction TBD" for values that it will predict.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_predictMissingValues_preview.png)
6. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_collapse.png)).

Run the recipe to generate the predictions. You can view the dataset as a values table to see the predictions. If needed, add the Drop Columns transformation after the Predict Missing Values transformation to drop the original column from the dataset.