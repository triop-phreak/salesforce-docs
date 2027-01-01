---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3cdfc6069bd854730714a10009c0b3f82a61012a37fc96c38665573d3624e92
title: CRM Analytics App Assets for Advocates’ Likelihood of Referring Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_referring_predictions_app_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_app_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 493876b161eb092d19d09929ed300fb18a9a033c891fe460b9ea8a45b94996eb
description: The template configuration that you created to predict the likelihood of advocates referring their friends installs a CRM Analytics app. The Advocates' Likelihood to Refer app template contains preconfigured recipes that generate datasets, a model, and a dashboard.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# CRM Analytics App Assets for Advocates’ Likelihood of Referring Predictions

The template configuration that you created to predict the likelihood of advocates referring their friends installs a CRM Analytics app. The Advocates' Likelihood to Refer app template contains preconfigured recipes that generate datasets, a model, and a dashboard.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5727e83">Recipe</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5727e86">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5727e89">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e83 ">Get Cntc, Rfrl, &amp; Trxn Example Dtast</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e86 ">
              <p style="margin-bottom:0;">This recipe creates datasets that store input features by using data from contacts,
                orders, referrals, and other entities, based on a selected activity Duration. Records
                created during this activity duration are excluded for feature calculation. These datasets
                are used to generate the Example Dataset for training the model. For example, if you're
                assessing referral likelihood for the next 30 days, the recipe looks back 30 days from
                today and calculates features accordingly. Referrals made during this period are used to
                create the target variable for training the model. </p>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e89 ">
              <ul>
                <li>Contact and Referral Program Example Dataset</li>

                <li>Referral Example Dataset</li>

                <li>Transaction Journal Example Dataset</li>

                <li>Voucher Example Dataset</li>

                <li>Referrals During Activity Duration Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e83 ">Get Example Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e86 ">The recipe creates a dataset that Einstein learns from by evaluating existing cases,
              and the contact and referral program, referral, transaction journal, and voucher datasets.
              This recipe creates features for two time periods (first half and second half) based on
              specified durations.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e89 ">Example Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e83 ">Get Cntc, Rfrl, &amp; Trxn Prediction Dtast</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e86 ">This recipe creates datasets that store input features by using data from contacts,
              orders, referrals, and other entities. These datasets are used in the Get Prediction Dataset
              recipe to create the Prediction Dataset.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e89 ">
              <ul>
                <li>Contact and Referral Program Prediction Dataset</li>

                <li>Referral Prediction Dataset</li>

                <li>Transaction Journal Prediction Dataset</li>

                <li>Voucher Prediction Dataset</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e83 ">Get Prediction Dataset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e86 ">The recipe creates a dataset that Einstein uses to generate predictions based on
              existing cases, and the contact and referral program, referral, transaction journal, and
              voucher datasets. This recipe is similar to the Example Recipe, but without excluding
              activity duration. </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e89 ">Prediction Dataset</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e83 ">Get Predicted Likelihood of Referrals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e86 ">This recipe creates a dataset that contains the predicted scores for the records. This
              recipe uses the Einstein Model to the Prediction Dataset to generate scores from 0-100,
              indicating the likelihood of referrals.</td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d5727e89 ">Predicted Likelihood of Referrals Dataset</td>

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

The CRM Analytics app installed based on the template configuration that you created contains the Predict Customer Likelihood of Referring model. The Predict Likelihood of Referrals node of the Get Predicted Likelihood of Referrals recipe uses this model to generate predictions.

## Dashboard

The Advocate Likelihood of Referring dashboard shows predictions generated by the Get Predicted Likelihood of Referrals recipe and includes data only for advocate members.

![Advocate Likelihood of Referring Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_likelihood_of_referring_dashboard.png)

The dashboard shows the average likelihood of advocates referring their friends, the number of referrals, and the unique number of advocates by state, city, and referral likelihood score. Use the charts to view the number of advocates by state, predictions based on membership duration, and transaction details by range. In the Advocate Transaction Details by Ranges chart, each metric tile represents a specific range of values.

The metric tiles with the darkest shade represent advocates with the highest possibility to refer. The tile with the darkest shade (Quartile 1) indicates higher referral potential and must be prioritized. The second tier, represented by the next darker shade, includes advocates who exhibit a strong possibility to refer and make up a significant portion of the member base. The metric ranges in the chart serve as filters and you can identify and categorize advocates or contacts based on their possibility to refer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Amounts of 0 in Transaction Journal records indicate that the transaction data from the external systems requires updating. The Referral system retrieves transactions from these systems and doesn't record them independently.

#### See Also

- [_Salesforce Help_: Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&language=en_US)
- [_Salesforce Help_: Build Models in Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_build.htm&language=en_US)