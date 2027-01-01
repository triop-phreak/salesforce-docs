---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d2aa748783420cddd4b83afccad43bb0c4586e92fc34139a8df2e84ad36cc26
title: Feedback Management and Sentiment Insights Recipes and Datasets to Predict Retail Banking Customer Churn
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_retail_banking_customer_churn_fm_si_recipes_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_customer_churn_fm_si_recipes_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e7244ef9227de11f16aa563893f48fd19e55c75c3d786b50cdcebf1273d83d7
description: The app created by using the Feedback Management & Sentiment Insights Features template runs two recipes to generate example and prediction sets.
products:
  - Financial Services
release: "264"
---
# Feedback Management and Sentiment Insights Recipes and Datasets to Predict Retail Banking Customer Churn

The app created by using the Feedback Management & Sentiment Insights Features template runs two recipes to generate example and prediction sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Feedback Management features are available with the Feedback Management - Starter license or the Feedback Management - Growth license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sentiment Insights features are available with the Feedback Management - Starter license or the Feedback Management - Growth license, and the Sentiment Insights license.</td></tr></tbody></table>

Recipes and Datasets   
| Recipe | Description | Generated Dataset |
| --- | --- | --- |
| Example Dataset | The recipe evaluates your customers’ account and contact data, their survey responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions, and the sentiment behind their responses to create an example set (training set) that Einstein learns from. | Example Dataset |
| Prediction Dataset | The recipe evaluates your customers’ account and contact data, their survey responses to customer satisfaction (CSAT) and Net Promoter Score (NPS) survey questions, and the sentiment behind their responses to create a prediction set (scoring set) for which Einstein gets predictions. | Prediction Dataset |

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