---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3dac6eaaf78044bcfef7de8088ff4f601e04f401f21de87354bc43f2461a9bd
title: Apply Transformations to Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_use_transformations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_use_transformations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9377dd2d3640c55a3b96aa3e10a25070e195cd116b984703977b97418b5c1fa
description: Transform modeling data to improve the reliability, accuracy, and explainability of predictions. For models created from scratch, Model Builder automatically transforms unstructured text and replaces missing data. You can also manually transform variables in binary or regression models.
products:
  - Data 360
release: "264"
---
# Apply Transformations to Your Data

Transform modeling data to improve the reliability, accuracy, and explainability of predictions. For models created from scratch, Model Builder automatically transforms unstructured text and replaces missing data. You can also manually transform variables in binary or regression models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80230e61">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e61 ">Allow users to manage models in AI Models</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e61 ">Enables you to create, update, and delete models in AI Models.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80230e92">PERMISSION SETS </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e92 ">Data Cloud Architect</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e92 ">Admin-level access to all AI Models features, including the ability to create, update,
              delete, and activate models.</td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SETS" class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e92 ">Data Cloud User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80230e92 ">Restricted access to use a model, including getting predictions and improvements
              derived from a model.</td>

          </tr>
        </tbody>
      </table>

## Text Clustering Transformation

The Text Clustering transformation analyzes unstructured text fields and creates text clusters. At prediction time, the model applies the transformation and assigns a predetermined text cluster based on the text provided. The transformation reduces high cardinality and combines free-form text fields into smaller clusters with similar data. This helps a model to learn from and use the text more effectively.

1. In Model Builder setup, click a text variable (such as, **Description**) that contains a unstructured text.
2. From the Settings tab and go to the Transformation dropdown menu.
3. Select **Text Clustering**.
    
    ![The Model Builder Prepare Variables page displaying the Text Clustering transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_transformation_text_clustering.png)
4. Apply the transformation and click **Next**. Continue to build the model and activate it when you're ready.

## Replace Missing Values Transformation

The Replace Missing Values transformation uses statistical imputation such as (mean, median, or mode) to populate missing values. At prediction time, the model calculates new values based on the settings you defined in Model builder and data from another similar variable in the dataset. It uses these numerical values to replace missing values. The transformation enhances data completeness and consistency in your analysis.

1. In Model Builder setup, click a numeric variable (such as, **Tenure**) that contains missing or null values.
2. Click the Settings tab.
3. From the Transformation dropdown, select **Replace Missing Values**.
    
    ![Model Builder Prepare Variables page displaying the Replace Missing Values transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_transformation_replace_missing_values.png)
4. From the Replace With dropdown, select **Average**, **Median**, or **Mode** to calculate the numerical values.
5. On the Group By dropdown, select the variable that you want to get the imputed values from.
6. Apply your transformation and click **Next**. Continue to build the model and activate it when you're ready.

## Date Transformations

You must transform date variables before they can be used by your model. During model training or at prediction time, the model uses the transformation settings you defined in Model builder to group and interpret date values. Dates can be transformed by the day of the week or month of the year, enabling the model to learn from these time-based patterns.

1. In Model Builder setup, click a date variable (such as, **Created Date**) that contains date values.
2. Click the Settings tab.
3. From the Transformation dropdown, select how you want to transform date values (by day or month).
    
    ![Model Builder Prepare Variables page displaying the date transformations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_transformations_dates.png)
4. Click **Next**. Continue to build the model and activate it when you're ready.