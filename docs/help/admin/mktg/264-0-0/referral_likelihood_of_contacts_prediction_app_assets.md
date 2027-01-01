---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 667e9895ce12ecbd66d7bd718dfc3507be0102c5d568017a67e3d36a8fc1b021
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_contacts_prediction_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_contacts_prediction_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b47753e0f2874781b6ef87db78923008b911ffc56f89e6067b378cf3ccc62b1
description: The template configuration that you created to predict the likelihood of contacts referring their friends installs a CRM Analytics app. The app contains preconfigured recipes that generate datasets, a model, and a dashboard.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# CRM Analytics App Assets

The template configuration that you created to predict the likelihood of contacts referring their friends installs a CRM Analytics app. The app contains preconfigured recipes that generate datasets, a model, and a dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains these preconfigured recipes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18110e80">Recipe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18110e83">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18110e86">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e80 ">Get Contacts Example Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e83 ">
              <p style="margin-bottom:0;">The recipe creates a dataset that Einstein learns from by evaluating existing
                cases, unique contacts, and orders. It generates features based on the specified
                duration</p>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e86 ">Contact Example Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e80 ">Get Contacts Prediction Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e83 ">This recipe creates datasets that store input features by using data from
              contacts, loyalty program members, case, and orders. This dataset is used in the Get
              Prediction Dataset recipe to create the Prediction Dataset.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e86 ">Contact Prediction Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e80 ">Get Referral Likelihood Predictions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e83 ">This recipe creates a dataset that contains the predicted scores for the
              records. This recipe uses the Einstein Model to the Prediction Dataset to generate
              scores from 0-100, indicating the likelihood of referrals.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d18110e86 ">Referral Likelihood Prediction Dataset</td>

          </tr>
        </tbody>
      </table>

Modify the recipes for any of these circumstances.

- Your schema deviates from the Referral Marketing schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Predict Contact Likelihood of Referring model. The Generate Referral Likelihood Predictions node of the Get Referral Likelihood Predictions recipe uses this model to generate predictions.

## Dashboard

The Contact Likelihood of Referring dashboard shows predictions generated by the Get Referral Likelihood Predictions recipe and includes only the non-advocate contacts data.

![Contact Likelihood of Referring](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/contact_likelihood_of_referring_dashboard.png)

The dashboard shows the average likelihood of contacts referring, the total contacts, the unique number of contacts by state, city, and the likelihood of referring score. Use the charts to see the number of contacts by state, prediction based on the duration since contact creation and the last transaction date, and how the prediction scores vary based on the values for various transaction metrics.