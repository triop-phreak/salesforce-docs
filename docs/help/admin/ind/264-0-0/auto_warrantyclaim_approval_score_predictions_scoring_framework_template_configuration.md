---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ce5b8d2be9ff13482e634ed85449d35739325c8e993a4bb8c203c65b13bc96
title: Create a CRM Analytics Template Configuration to Predict Vehicle and Part Warranty Claim Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantyclaim_approval_score_predictions_scoring_framework_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantyclaim_approval_score_predictions_scoring_framework_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af0ae8a31ea10879e8d2888c4b5206cb0f4558af78292cab3626680e8e766ef7
description: Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of vehicle and part warranty claims getting approved.
products:
  - Automotive
release: "264"
---
# Create a CRM Analytics Template Configuration to Predict Vehicle and Part Warranty Claim Approvals

Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of vehicle and part warranty claims getting approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66220e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66220e72 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66220e72 ">Scoring Framework Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66220e72 ">To install a CRM Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66220e72 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note To get these predictions, you don’t need to select the prediction duration and historical datasets. As a result, the Select Prediction Duration & CRM Analytics Datasets step doesn’t appear when you select Warranty Claim Approval Score (Manufacturing or Automotive Cloud) as the template configuration type.

1. In Scoring Framework, create a CRM Analytics template configuration that uses Warranty Claim Approval Score (Manufacturing or Automotive Cloud) as the template configuration type.
2. Select **Claim** as the object to train your model and get predictions for.
3. To better analyze your data, include input features that are in a CRM Analytics dataset.
4. Define the target variable for your model.
    - To define a predefined target variable, select **Warranty Claim with 50 Percent Claimed Amount Approved** or **Warranty Claim with 70 Percent Claimed Amount Approved**.
    - To define a custom target variable, add conditions.
5. Select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.
6. To focus your predictions on a specific subset of the claims data, define filter conditions.
7. To display your generated predictions in records, select a preconfigured output connector, and then select one of these objects and its field to store the prediction.
    - Claim
    - Claim Coverage
    - Claim Coverage Payment Detail
    - Claim Item
    - Claim Participant
8. To show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations, create an AI Accelerator use case.
9. Show predictions on Claim record pages.

#### See Also

- [_Salesforce Help_: Input Features to Get Vehicle and Part Warranty Claim Approval Predictions](https://help.salesforce.com/s/articleView?id=ind.auto_warrantyclaim_approval_score_predictions_input_features.htm&release=264.0.0&type=5 "Select input features from a set of calculated values.")