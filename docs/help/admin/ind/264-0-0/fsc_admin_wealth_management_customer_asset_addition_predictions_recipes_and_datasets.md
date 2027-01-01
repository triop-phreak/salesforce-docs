---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aab650f3a71e95651a3b0ebc7ea109f4d9557db988c212cd9d7e237c32afd4cc
title: Recipes and Datasets to Predict Customers Likely to Add More Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_wealth_management_customer_asset_addition_predictions_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_wealth_management_customer_asset_addition_predictions_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32b87e11369e8dde8e3582a8586c67f5c22042736a26e4e9f34c72827eb08ce8
description: The app created by using the Customer Likelihood of Adding Assets template creates three recipes. The recipes create example, prediction, and predicted score datasets.
products:
  - Financial Services
release: "264"
---
# Recipes and Datasets to Predict Customers Likely to Add More Assets

The app created by using the Customer Likelihood of Adding Assets template creates three recipes. The recipes create example, prediction, and predicted score datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

Recipes and Datasets   
| Recipe | Description | Output |
| --- | --- | --- |
| Example Dataset to Predict Added Assets | Evaluates account snapshot data, financial account snapshot data, and data from configured objects to create an example dataset that Einstein learns from. | Example dataset |
| Feature Dataset to Predict Added Assets | Evaluates account snapshot data, financial account snapshot data, and data from configured objects to create a prediction dataset based on which Wealth Management customers who are likely to add assets are identified. | Prediction dataset |
| Prediction Dataset to Predict Added Assets | Evaluates the prediction dataset to get the prediction score of customers likelihood to buy assets and the top three factors that possibly contribute to asset addition. | Predicted Score and Top Contributing Factor dataset |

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