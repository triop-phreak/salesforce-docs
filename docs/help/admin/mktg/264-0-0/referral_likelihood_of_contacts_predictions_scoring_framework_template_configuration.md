---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 800ffb3b90e0ffe16d042dea2a4d0dd2f6271b994897965ac2d1bdcc945d7463
title: Create a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_contacts_predictions_scoring_framework_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_contacts_predictions_scoring_framework_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18679c37cede273c6ad9591cab458c76b50dcada0f907063f24a06276c9d6f2e
description: Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of non-advocate contacts referring their friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a CRM Analytics Template Configuration

Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions about the likelihood of non-advocate contacts referring their friends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15610e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15610e72 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15610e72 ">AI Accelerator User AND CRM Analytics Plus Admin AND Loyalty Analytics
              Admin</td>

          </tr>
        </tbody>
      </table>

1. In Scoring Framework, create a CRM Analytics template configuration that uses Contacts’ Likelihood to Refer (Referral Marketing) as the template configuration type.
2. Select **Contact** as the object to train your model and get predictions for.
3. To better analyze your data, include input features that are in a CRM Analytics dataset.
    
    Ensure that the dataset includes both training and scoring data appended together, and includes a field named IsTraining to distinguish between them, true for training and false for scoring.
4. To calculate the Order and Order Item features, select the datasets.
    
    If you want to use the data from core Salesforce Order and Order Items objects, don't select the datasets.
5. To calculate the target variable, select the number of months.
6. Define the target variable for your model.
    - To define a predefined target variable, select **Referral Count in Activity Duration**.
    - To define a custom target variable, add conditions.
7. Select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.
8. To focus your predictions on a specific subset of data, define filter conditions.