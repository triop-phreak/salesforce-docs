---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa8d9f79f6e2e7a6466757c1a6a7bc5ec8271fb844045a2ea4776a0bbdd1548
title: CRM Analytics App Assets to Predict Vehicle and Part Warranty Claim Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantyclaim_approval_score_predictions_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantyclaim_approval_score_predictions_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed3ef85a0ef4698f8d43c601d7708faa606b854dedcb2abebaefba61b4e83864
description: The CRM Analytics app installed by the template configuration that you created to predict vehicle and part warranty claim approvals contains preconfigured recipes that generate datasets, and a model.
products:
  - Automotive
release: "264"
---
# CRM Analytics App Assets to Predict Vehicle and Part Warranty Claim Approvals

The CRM Analytics app installed by the template configuration that you created to predict vehicle and part warranty claim approvals contains preconfigured recipes that generate datasets, and a model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains these preconfigured recipes.

  
| Recipe | Description | Output |
| --- | --- | --- |
| Get Example Dataset | The recipe creates a dataset that Einstein learns from by evaluating existing accounts, claims, claim coverages, claim items, code sets, assets, asset warranties, warrant terms, and products. | Example Dataset |
| Get Prediction Dataset | The recipe creates a dataset that Einstein uses to generate predictions. The recipe evaluates existing accounts, claims, claim coverages, claim items, code sets, assets, asset warranties, warrant terms, and products. | Prediction Dataset |
| Get Predicted Claim Approval Scores | The recipe evaluates the prediction dataset and then generates predictions about the likelihood of warranty claims getting approved and the top three factors that possibly affect the predictions. The recipe then writes details of the predicted warranty claim approval score and the top three predictors to the relevant records of the writeback object that’s selected for the template configuration in Scoring Framework. | Predicted Warranty Claim Approval Score Dataset |

Modify the recipes for any of these circumstances.

- Your schema deviates from the Automotive Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Warranty Claim Approval Predictions model. The Predict Likelihood of Warranty Claim Approval node of the Get Predicted Claim Approval Scores recipe uses this model to generate predictions.

#### See Also

- [_Salesforce Help_: Manage Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [_Salesforce Help_: Build Models in Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_build.htm&type=5&language=en_US)