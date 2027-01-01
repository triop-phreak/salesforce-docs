---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc35221bba9af227a568825e4cfbf3eecfaaf039af48eb0729f2a91ea00f2e81
title: Customize Factors for the Churn Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_feedback_management_sentiment_insights_customize_factors_for_the_churn_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_feedback_management_sentiment_insights_customize_factors_for_the_churn_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad5f0030d3668890e44a4b3dac834766246bc6214fbdd935f61db43cd3099b9
description: You can use fields from your data model as churn factors by updating the preconfigured recipes and the model.
products:
  - Communications
release: "264"
---
# Customize Factors for the Churn Model

You can use fields from your data model as churn factors by updating the preconfigured recipes and the model.

1. To generate example and prediction datasets using factors from your data model, customize the existing recipes. For example, to remove Tenure and add Monthly Usage as a factor, replace Tenure by specifying the field in your data model that stores the Monthly Usage value.
2. Update the preconfigured model.
    
    Use Monthly Usage instead of Tenure as a factor for the machine learning model.

## Update Out-of-the-Box Recipes for Churn Prediction Model

After an update, rerun the recipes. Ensure that the recipes are run in the order listed in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7592e93">Recipe</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7592e96">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7592e99">Output</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Feedback Management Dataset</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes Feedback Management data of contacts related to the subscribers' accounts. This recipe generates a dataset containing subscribers' responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">Feedback Management dataset</td>

            </tr>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Feedback Management &amp; Sentiment Insights Dataset</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes Feedback Management and Sentiment Insights data of contacts related to the subscribers' accounts. This recipe generates a dataset containing subscribers' responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions and the sentiment behind their responses.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">Feedback Management and Sentiment Insights dataset</td>

            </tr>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Training Dates</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes the daily usage data to generate a snapshot date and the activity start date. Then, the system calculates the customer lifetime value from inception to the snapshot date for training and scoring windows by aggregating the top-up amount.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">
                <ul>
                  <li>
                    <p>Training Activity Dates &amp; Customer Lifetime Value</p>
                  </li>

                  <li>
                    <p>Scoring Activity Dates &amp; Customer Lifetime Value</p>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Training Trends</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes subscription data, cases, asset data, product data, daily usage activity, case data to generate the training trend.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">Transformed Training Trends</td>

            </tr>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Example Dataset</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes training trend data, the subscription date, the training activity dates, and the Feedback Management data or Feedback Management and Sentiment Insights data to create an example dataset.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">Example Dataset</td>

            </tr>
            <tr class="">
              <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e93 ">Prediction Dataset</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e96 ">Processes subscription data, asset data, product data, daily usage activity, case data, and the Feedback Management data or Feedback Management and Sentiment Insights data to generate the prediction dataset.</td>

              <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d7592e99 ">Prediction Dataset</td>

            </tr>
          </tbody>
        </table>

SEE ALSO

- [Manage Recipes](https://help.salesforce.com/apex/htviewhelpdoc?id=bi_integrate_data_prep_recipe_manage_monitor.htm&language=en_US)
- [Einstein Discovery Capacities and Limits](https://help.salesforce.com/apex/htviewhelpdoc?id=bi_edd_limits.htm&language=en_US)

## Update Out-of-the-Box Churn Prediction Model

To get insights and predictions based on your factors, edit and update the Subscriber Churn Indicators model settings.

1. Edit and update the Subscriber Churn Indicators model settings.
    
    For more information on editing and updating model settings, see [Edit Model Settings](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_modify.htm&type=5&language=en_US).
2. Redeploy the model after updating the required factors.![Updated churn indicators in Story Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/subscriber_churn_indicators_story_settings.png)

SEE ALSO

- [About Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_intro.htm&type=5&language=en_US)