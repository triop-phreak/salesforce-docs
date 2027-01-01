---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 972fc39dcbb3851df9ecd163c7e22e3e9d73b1e631ef8d975c16ec6ff916f92e
title: Customize the Factors for the Churn Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_factors_for_the_churn_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_factors_for_the_churn_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f12cda697e9b14865c70e2e954581fa8dc6883160c31114582418c2551ee00f
description: If necessary, you can extract and use factors from your data model by using the current Churn Prediction implementation.
products:
  - Communications
release: "264"
---
# Customize the Factors for the Churn Model

If necessary, you can extract and use factors from your data model by using the current Churn Prediction implementation.

Here's an example of customizing factors for the churn model:

1. To generate the new training and scoring datasets, update the existing set of recipes. For example, to remove **Tenure** and add **Customer Satisfaction** as a factor, replace **Tenure** with **Customer Satisfaction** by supplying the new field in your data model that stores the **Customer Satisfaction** value.
2. Update the preconfigured Story template.
    
    Use **Customer Satisfaction** instead of **Tenure** as a factor for the machine learning model.

## Update Out-of-the-Box Recipes

After an update, rerun the recipes. Ensure that the recipes are run in the order listed in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24727e117">Recipe Name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24727e120">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24727e123">Output</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e117 ">Dates and CLV Recipe</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e120 ">Processes the daily usage data to generate a snapshot date and the activity start date. Then, the system calculates the customer lifetime value from inception to the snapshot date for training and scoring windows by aggregating the top-up amount.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e123 ">
                <ul>
                  <li>
                    <p>Scoring activity dates</p>
                  </li>

                  <li>
                    <p>Customer Lifetime Value</p>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e117 ">Training Label Recipe</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e120 ">Processes the snapshot date and subscription end date to create churned labels.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e123 ">Churn field names</td>

            </tr>
            <tr class="">
              <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e117 ">Scoring Trend Recipe</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e120 ">Generates a scoring trend based on the subscription data, cases, and daily usage activity.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e123 ">Scoring dataset for churn trends</td>

            </tr>
            <tr class="">
              <td data-label="Recipe Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e117 ">Training Trend Recipe</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e120 ">Generates a training trend based on the subscription data, cases, and daily usage activity.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d24727e123 ">Training dataset for churn trends</td>

            </tr>
          </tbody>
        </table>

**Example: Scoring Trend Recipe**

![Example Scoring Trend Recipe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/example_scoring_trend_recipe.png)

## Update Out-of-the-Box Model

To get insights and predictions based on your custom features, edit and update the Minimize Churned 1 model settings.

1. Edit and update the Minimize Churned 1 model settings.
    
    For more information on editing and updating model settings, see [Edit Model Settings](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_modify.htm&type=5&language=en_US).
2. Redeploy the model after updating the required factors.

See Also

- [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_create.htm&type=5&language=en_US)
- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Create Datasets from Uploaded CSV Files](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_upload_csv_ui.htm&type=5&language=en_US)