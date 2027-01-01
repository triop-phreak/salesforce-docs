---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b35a251365d2ec3ad18d4f1915ffc067a1dfcb1c29f2626420773286d510a9
title: Set Up Potential to Become a Major Donor Predictions in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_set_up_major_donor_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_major_donor_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da129015a6443a218d881665ae04065b98db8c6e9a85420a84d34758536fa091
description: Set up the Potential to Become a Major Donor prediction to discover the donors who are most likely to give a major gift. Identifying potential major gift donors helps gifts officers focus their limited time on the right prospects and grow your major gifts pipeline.
products:
  - Education Cloud
release: "264"
---
# Set Up Potential to Become a Major Donor Predictions in Education

Set up the Potential to Become a Major Donor prediction to discover the donors who are most likely to give a major gift. Identifying potential major gift donors helps gifts officers focus their limited time on the right prospects and grow your major gifts pipeline.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in **Enterprise**, **Unlimited**, **Developer** and **Agentforce 1** editions with the Agentforce for Nonprofit add-on license where Fundraising and Data 360 are enabled. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d52888e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52888e90 ">To set up, train, and manage prediction models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52888e90 ">
              <ul>
                <li><span>Data 360</span> Architect permission set</li>

                <li>AI Accelerator User permission set</li>

                <li>Fundraising Access permission set</li>

                <li>AI Accelerator with Scoring Framework permission set
                  license</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52888e90 ">To get predictions from a trained model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52888e90 ">
              <ul>
                <li><span>Data 360</span> User permission set </li>

                <li>Fundraising Access permission set</li>

                <li>AI Accelerator User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up the prediction, complete this preparation.

- Set up Data 360 and install the Fundraising data kit, so that the required data model objects (DMOs) are available. If the Fundraising data kit is installed, redeploy it so you have the latest updates.
- In Setup, turn on [Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.enable_scoring_framework.htm&language=en_US) and [AI Accelerator](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_enable.htm&language=en_US).
- Assign the permission sets listed previously to yourself and to the fundraisers who view scores.
- Decide your major gift threshold and the time frame over which gifts count toward it.
- Confirm that your fundraising data is reasonably complete for the donors you want to score.

## Set Up and Train the Model

The setup wizard runs on the AI Models. Each step renders from the template's configuration, so follow the guided pages in order.

1. From the App Selector Grid, search for and select AI Models, or go to the AI Models tab in Data 360.
2. In AI Models, start a new prediction.
3. On the Select Type page, go to Create from Template and select **Potential to become a major donor**.
4. On the Define Configuration page, review the template and continue.
5. On the Select Data Space page, select the **Data Space** where you installed the Fundraising data kit.
6. On the Select Subject (Grain) page, for **Prediction Granularity Level (Grain)**, select **Account**, so that the model predicts at the donor level.
7. On the Select Model Training Duration page, select a **Training Time Period**. The model uses data from this time period to find patterns.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note The most recent 12 months of data is reserved to validate the model's accuracy. Training uses historical data from before this time period.
8. To limit which donors the model includes, on the Configure Filters for Account page, add filters.
9. On the Select and Configure Prediction Criteria page, define what you're predicting.
    1. Confirm that the prediction is based on paid gift transactions’ current amount.
    2. For **Define the Major Donor threshold**, enter the minimum gift amount that qualifies a donor as a major donor, in your default currency.
    3. For **Gift Transaction Roll-up Period**, select to use either a 12-month roll-up period or a single gift transaction.
10. On the Select Prediction Input Variables page, select the input variables (predictive features) to include.
    
    Select a minimum of three up to a maximum of 49 variables.
11. On the Select an Algorithm for Your Model page, select an algorithm.
    
    Initially, try XGBoost or CatBoost.
12. On the Enable Asset Saving page, turn on asset saving to retain your configuration.
13. On the Review and Train page, review your selections and start training.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Training is at no additional cost. You're charged for inference per scored donor, and Data 360 credit usage varies with the number of variables and refresh rate. Iterate with inputs until the model accuracy is performant. Try different algorithms, different input variable combinations, and different parameters until the model is working as intended.

## Activate and Use the Scores

After training completes, activate the model in AI Models, formerly Einstein Studio Model Builder. Then make the scores available to fundraisers.

- Add the AI Accelerator card web component to the Person Account record page in the Lightning App Builder.
- Use the prediction DMO to build reports and dashboards in Data 360.

SEE ALSO:

- [Interpret Fundraising Prediction Scores and Top Predictors](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_interpret_prediction_scores.htm&release=264.0.0&type=5 "Read a donor's fundraising prediction score and the top predictors behind it, so you know who to prioritize and why.")
- [Set Up AI Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_license_perms.htm&language=en_US)
- [Activate Your Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_mm_activate_models.htm&language=en_US)
- [Get Predictions, Prescriptions, and Top Predictors](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_utilize.htm&language=en_US)
- [Use Predictive AI with Agents and Prompt Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_generative.htm&language=en_US)