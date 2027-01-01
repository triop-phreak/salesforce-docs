---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bd85f1bd5474fcb942d8a39fa6c851c029e7e1bcefa6c7b72e68fe28807fd7e
title: Input Features to Get Product Warranty Claim Approval Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_approval_score_predictions_input_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_approval_score_predictions_input_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a476a315010d8df2042e38ed0ec374a6bd42101e3c09f8467f67ab63c6a803a
description: Select input features from a set of calculated values.
products:
  - Manufacturing
release: "264"
---
# Input Features to Get Product Warranty Claim Approval Predictions

Select input features from a set of calculated values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

 
| Input Feature Label | Description |
| --- | --- |
| Account Billing City | The billing city of the account for which predictions are generated. |
| Approval Rate For Approved 50 Percent Claimed Amount Claims | The claim approval rate for each account. The rate is calculated based on the claim’s created date when the predefined target variable is Warranty Claim with 50 Percent Claimed Amount Approved. |
| Approval Rate For Approved 70 Percent Claimed Amount Claims | The claim approval rate for each account. The rate is calculated based on the claim’s created date when the predefined target variable is Warranty Claim with 70 Percent Claimed Amount Approved. |
| Asset Name | The asset for which predictions are generated. |
| Claim Item Category | The category of the claim item related to the warranty claim for which predictions are generated. |
| First Claim Coverage Type | The first coverage type in the Get Example Dataset recipe that has the maximum total claimed amount from claim coverage for each claim. |
| First Causal Part | In the Get Example Dataset recipe, the first causal part is the first causal part that has the maximum total adjusted amount from claim coverage for each claim. In the Get Prediction Dataset recipe, it’s the first causal part that has the maximum total claimed amount from claim coverage for each claim. |
| First Product Fault Code | In the Get Example Dataset recipe, the first product fault code is the first fault code that has the maximum total adjusted amount from claim coverage for each claim. In the Get Prediction Dataset recipe, it’s the first fault code that has the maximum total claimed amount from claim coverage for each claim. |
| First Warranty Term Name | The first warranty term name in the Get Example Dataset recipe that has the maximum total claimed amount from claim coverage for each claim. |
| First Warranty Term Type | The first warranty term type in the Get Example Dataset recipe that has the maximum total claimed amount from claim coverage for each claim. |
| Product Category Code | The category code of the product for which predictions are generated. |
| Product Family | The product family for which the predictions are generated. |
| Product Name | The product for which predictions are generated. |

#### See Also

- [Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&type=5&language=en_US)