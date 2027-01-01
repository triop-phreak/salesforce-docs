---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce68bf0bd1f071d919b2992850bc106d0afd93c7e5f0232057849429f2316541
title: Advanced AI Template Recipes and Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_product_recommendation_predictions_advanced_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_advanced_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87425d097ff01b6450492d366b66792edb6162bbca52746c970376a3fc928eda
description: The app created by using the Advanced AI for Product Recommendation template creates four recipes. The recipes create feature, example, prediction, and predicted score datasets.
products:
  - Financial Services
release: "264"
---
# Advanced AI Template Recipes and Datasets

The app created by using the Advanced AI for Product Recommendation template creates four recipes. The recipes create feature, example, prediction, and predicted score datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

Recipes and Datasets   
| Recipe | Description | Output |
| --- | --- | --- |
| Account Record Type & Product Dataset | Evaluates account snapshot data, financial account snapshot data, and data from configured objects to create a dataset that combines financial account data and account data for specific record types and products. | Account Record Type & Product dataset |
| Example Dataset | Evaluates account snapshot data, financial account snapshot data, and data from configured objects to create an example dataset that Einstein learns from. | Example dataset |
| Prediction Dataset | Evaluates account snapshot data, financial account snapshot data, and data from configured objects to create a prediction dataset for which product recommendations are predicted. | Prediction dataset |
| Product Purchase Score & Predictors Dataset | Evaluates the prediction dataset to get product recommendation score and top predictors that encourage customers to purchase products. | Purchase Score & Predictors dataset |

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