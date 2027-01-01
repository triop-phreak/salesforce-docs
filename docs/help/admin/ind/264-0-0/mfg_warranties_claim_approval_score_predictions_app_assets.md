---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e17ca58f9824969ed3cfd296b69d7a0c776a6d7e7bdd7de0771edb9d8259fc1
title: CRM Analytics App Assets to Predict Product Warranty Claim Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_approval_score_predictions_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_approval_score_predictions_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02979381888bb1c24e44902caa405b8a85f4e21d3ab632d9228a1467d665c17c
description: The CRM Analytics app by the template configuration that you created to predict product warranty claim approvals contains preconfigured recipes that generate datasets, and a model.
products:
  - Manufacturing
release: "264"
---
# CRM Analytics App Assets to Predict Product Warranty Claim Approvals

The CRM Analytics app by the template configuration that you created to predict product warranty claim approvals contains preconfigured recipes that generate datasets, and a model.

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

- Your schema deviates from the Manufacturing Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Warranty Claim Approval Predictions model. The Predict Likelihood of Warranty Claim Approval node of the Get Predicted Claim Approval Scores recipe uses this model to generate predictions.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Build Models in Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_build.htm&type=5&language=en_US)