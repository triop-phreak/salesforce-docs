---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a56e28c8d5aeaec17b2fea7861685d7d2c8558e30784b1d2e11cd2c8af1e2f8c
title: Create a Visit Recommendation Next Best Action Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e60990e651baf2574efcdf9cc12c431a520bd19a56d0278ebcfcf4e1e18ec518
description: Create a visit recommendation strategy that allows Einstein to provide visit recommendations. First, create a flow because a strategy is run using an active flow. When sales managers and field reps create a visit recommendation request, they select a strategy that’s used to create recommendations.
products:
  - Consumer Goods
release: "264"
---
# Create a Visit Recommendation Next Best Action Strategy

Create a visit recommendation strategy that allows Einstein to provide visit recommendations. First, create a flow because a strategy is run using an active flow. When sales managers and field reps create a visit recommendation request, they select a strategy that’s used to create recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82927e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82927e63 ">To create or manage action strategies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82927e63 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Next Best Action Strategies</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82927e63 ">To run an action strategy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82927e63 ">
              <p>Run Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Flow User field enabled on the user detail page</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Prerequisites for Einstein Discovery Predictions](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_prerequisites.htm&release=264.0.0&type=5)**  
    Irrespective of whether you use external data or data from the Consumer Goods Cloud schema, configure the required objects before you use the templates to load the data and generate predictions.
- **[Configure Your Calendar Dataset (Optional)](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_cal_dataset.htm&release=264.0.0&type=5)**  
    You can configure the default calendar dataset to match your business calendar. Consider a scenario in which your business defines calendar data that is different from the default dataset. For example, the financial year of your business is between November and October, instead of the typical calendar year from April to March. Or, your business week starts from Thursday instead of Monday. Or, you have only four working days in a business week. In any of these scenarios, you can adjust the default dataset to reflect the changes that your business requires.
- **[Create Apps by Using Prebuilt Templates](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_app_templates_overview.htm&release=264.0.0&type=5)**  
    Templates help you create a custom app with the fields and data based on which you want to develop your prediction model. The app templates for Consumer Goods let you sync external point-of-sales data, and consume the data to generate training or scoring datasets and predict revenue uplift. Or, you can use the template deployment wizard to create an app with custom fields. The app then deploys prebuilt recipes and creates an Einstein Discovery model.
- **[Update the Prediction Data in Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_update_prediction.htm&release=264.0.0&type=5)**  
    Use Einstein Discovery predictions to generate visit recommendations. You can do so by [creating an output connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5&language=en_US) to map the predictions to your Salesforce org, and then [creating a recipe](https://help.salesforce.com/s/articleView?id=sf.sdp_prepare_create_recipe.htm&type=5&language=en_US) that writes the revenue prediction data in the output connection. The output node in the recipe contains the output connector, a custom object, and the mapping from the dataset to the Salesforce object.
- **[Configure Recipes to Map Your Data with the Consumer Goods Schema (Optional)](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_config_recipes.htm&release=264.0.0&type=5)**  
    Salesforce provides several customizable out-of-the-box recipes.
- **[Configure the Next Best Action Strategy](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_strategy_with_einstein_discovery.htm&release=264.0.0&type=5)**  
    Configure a Next Best Action (NBA) strategy to load records from CustomObject, and apply relevant rules to generate strategy scores and reasons.
- **[View Model-Based Visit Recommendation](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_visit_recommendation.htm&release=264.0.0&type=5)**  
    As a Sales Manager, create a visit recommendation and map the recommendation strategy to the Next Best Action (NBA) strategy that loads the model-based prediction data. When you trigger this request to generate visit recommendations for the store and date range, Salesforce runs the NBA strategy for each date during the specified interval and generates recommendations accordingly.

#### See Also

- [Build Your Prediction](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_create_guided_setup.htm&type=5&language=en_US)