---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23f043cff991bd5458a52215d3968ef9460f2204d0dbd330acee2433aa5be2d5
title: Create a CRM Analytics Template Configuration to Predict Advocates' Likelihood of Referring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_referring_predictions_scoring_framework_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_scoring_framework_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e00477539aa8cb2984c1d0c0ffb9b1ec433a558cac94887956d5ed1807b05d3
description: Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of advocates referring their friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a CRM Analytics Template Configuration to Predict Advocates' Likelihood of Referring

Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of advocates referring their friends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7590e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7590e75 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7590e75 ">AI Accelerator User AND CRM Analytics Plus Admin AND Loyalty Analytics
              Admin</td>

          </tr>
        </tbody>
      </table>

1. In Scoring Framework, create a CRM Analytics template configuration that uses Advocates’ Likelihood to Refer (Referral Marketing) as the template configuration type.
2. Select **Contact** as the object to train your model and get predictions for.
3. To better analyze your data, include input features that are in a CRM Analytics dataset.
    
    Ensure that the dataset includes both training and scoring data appended together, and includes a field named "IsTraining" to distinguish between them (true for training, false for scoring).
4. To calculate the order and order item features, select the datasets.
    
    If you want to use the data from core Salesforce order and order items objects, don't select the datasets.
5. To predict the likelihood of referrals, select a referral program.
    
    Select only one referral program.
6. To create model features, select the training period in months.
    
    Make sure that the selected referral program includes the data for the selected number of months.
7. To calculate the target variable, select the number of months.
8. Define the target variable for your model.
    - To define a predefined target variable, select **Referral Count in Activity Duration**.
    - To define a custom target variable, add conditions.
9. Select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.
10. To focus your predictions on a specific subset of data, define filter conditions.

#### See Also

- [_Salesforce Help_: Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&language=en_US)
- [_Salesforce Help_: Input Features to Get Predictions about Contacts’ Likelihood of Referring](https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_input_features.htm&release=264.0.0&type=5 "Select input features from a set of calculated values.")