---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcf19c9f610ebd896890d8d817356c335d4c991f21fc2f2d8e55c7d268a5aac6
title: Basic AI Template Recipes and Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_product_recommendation_predictions_basic_recipes_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_basic_recipes_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6695c78ae80a0a62aee74bc093dc4cababe0368c5ca739312e69c23f6e677807
description: The app created by using the Basic AI for Product Recommendation template creates four recipes. The recipes create account, account snapshot, financial account snapshot, and predicted score datasets.
products:
  - Financial Services
release: "264"
---
# Basic AI Template Recipes and Datasets

The app created by using the Basic AI for Product Recommendation template creates four recipes. The recipes create account, account snapshot, financial account snapshot, and predicted score datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with the Revenue Intelligence for Financial Services license</td></tr></tbody></table>

Recipes and Datasets   
| Recipe | Description | Output |
| --- | --- | --- |
| Clustered Account Dataset | Evaluates data from configured objects to create an account dataset by using the clustered transformation. | Clustered Account dataset |
| Account Snapshot Dataset | Evaluates data from configured objects to create an account snapshot dataset. | Account Snapshot dataset |
| Financial Account Snapshot Dataset | Evaluates account snapshot dataset and data from configured objects to create a financial account snapshot dataset. | Financial Account Snapshot dataset |
| Product Purchase Score & Predictors Dataset | Evaluates the clustered account dataset, financial account snapshot dataset, and data from configured objects to get product recommendation score and the top predictors that encourage customers to purchase products. | Purchase Score & Predictors dataset |

You can modify the recipes in these scenarios:

- Your schema deviates from the Financial Services Cloud schema.
- A custom field of an existing entity changes.
- The usage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)