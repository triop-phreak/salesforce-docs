---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca21b74b3f65173f5dcc5d1d4571145e6ee523474258eb51104c7dd9b8f1fd30
title: Input Features to Get Vehicle and Part Warranty Claim Approval Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantyclaim_approval_score_predictions_input_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantyclaim_approval_score_predictions_input_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 151c464a22aa01b5861b2d773e5508a6375ef2574e08caf2fb2364c60d28e341
description: Select input features from a set of calculated values.
products:
  - Automotive
release: "264"
---
# Input Features to Get Vehicle and Part Warranty Claim Approval Predictions

Select input features from a set of calculated values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains these preconfigured recipes.

  
| Recipe | Description | Output |
| --- | --- | --- |
| Get Example Dataset | The recipe creates a dataset that Einstein learns from by evaluating existing accounts, claims, claim coverages, claim items, code sets, assets, asset warranties, warrant terms, and products. | Example Dataset |
| Get Prediction Dataset | The recipe creates a dataset that Einstein uses to generate predictions. The recipe evaluates existing accounts, claims, claim coverages, claim items, code sets, assets, asset warranties, warrant terms, and products. | Prediction Dataset |
| Get Predicted Claim Approval Scores | The recipe evaluates the prediction dataset and then generates predictions about the likelihood of warranty claims getting approved and the top three factors that possibly affect the predictions. The recipe then writes details of the predicted warranty claim approval score and the top three predictors to the relevant records of the writeback object that’s selected for the template configuration in Scoring Framework. | Predicted Warranty Claim Approval Score Dataset |

#### See Also

- [_Salesforce Help_: Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&type=5&language=en_US)