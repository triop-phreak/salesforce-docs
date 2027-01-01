---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdef88a5bd23799d6c98ee8c7b29fff63d792962b8b2b8e39b826a329000ad38
title: Recipes and Datasets to Predict Customer Churn Risk for Wealth Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_wealth_management_customer_churn_predictions_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_wealth_management_customer_churn_predictions_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88b6ef814e75ec69b7084dbb3c32d13cfc9280b23d71e3bbefce2c47d3e73dcc
description: The app created by using the Customer Churn Risk for Wealth Management template creates three recipes. The recipes create example, historical, prediction, and predicted score datasets.
products:
  - Financial Services
release: "264"
---
# Recipes and Datasets to Predict Customer Churn Risk for Wealth Management

The app created by using the Customer Churn Risk for Wealth Management template creates three recipes. The recipes create example, historical, prediction, and predicted score datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Recipes and Datasets">
      <caption>Recipes and Datasets</caption>
      <colgroup>
        <col style="width:22.675736961451246%">
        <col style="width:36.054421768707485%">
        <col style="width:41.269841269841265%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206461e66">Recipe</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206461e69">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206461e72">Output</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e66 ">Wealth Management Churn Example Dataset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e69 ">Evaluates account snapshot data, financial account snapshot data, and data from
            configured objects to create an example dataset that Einstein learns from. If you chose to
            include Feedback Management and Sentiment Insights features when creating the app, the recipe
            also evaluates the example set containing these features.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e72 ">Example dataset</td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e66 ">Wealth Management Churn Feature Dataset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e69 ">Evaluates account snapshot data, financial account snapshot data, and data from
            configured objects to create a historical dataset with details of accounts that were
            previously likely to churn. The recipe also creates a prediction dataset based on which
            Wealth Management customers who are likely to churn are identified. If you chose to include
            Feedback Management and Sentiment Insights features when creating the app, the recipe also
            evaluates the prediction set containing these features.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e72 ">
            <ul>
              <li>Historical dataset</li>

              <li>Prediction dataset</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e66 ">Wealth Management Churn Prediction Dataset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e69 ">Evaluates the prediction dataset to get the churn score of customers and the top three
            factors that possibly contribute to churn.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d206461e72 ">Predicted Score and Top Contributing Factor dataset</td>

        </tr>
      </tbody>
    </table>

You can modify the recipes in these scenarios:

- Your schema deviates from the Financial Services Cloud schema.
- A custom field of an existing entity changes.
- The use of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)