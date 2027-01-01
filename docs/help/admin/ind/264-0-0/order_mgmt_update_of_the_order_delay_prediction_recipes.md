---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 872448f712d2d9180a0cb84509d470549cae8f3851d37e85601a1787a249b88f
title: Update of the Order Delay Prediction Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_update_of_the_order_delay_prediction_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_update_of_the_order_delay_prediction_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 558b16984ea80cc0cc9d2f463e9076025b114893481e8d8ad182a154a15b8326
description: Customize recipes to use additional features from your data model. Ensure that the recipes are run in the same order as listed in this table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Update of the Order Delay Prediction Recipes

Customize recipes to use additional features from your data model. Ensure that the recipes are run in the same order as listed in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRM for Comms Admin, and Order Management licenses</td></tr></tbody></table>

To view the recipes, from Analytics Studio, click ![The settings button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/einstein/om-einstein_settings.png), click **Data Manager**, and then go to the Recipes tab.

  
| Recipe | Description | Output |
| --- | --- | --- |
| Get Example Set to Predict Order Delay | Evaluates data from orders, order members, order items, products, orchestration items, orchestration item definitions, and tasks to create an example dataset that Einstein learns from. | Example Dataset |
| Get Scoring Set to Predict Order Delay | Evaluates data from orders, order members, order items, products, orchestration items, orchestration item definitions, and tasks to create a prediction dataset that Einstein generates predictions for. | Prediction Dataset |
| Get Order Delay Predictions & Predictors | Evaluates the prediction dataset to get predictions about in-progress orders that are at risk of delay and the top three predictors. | Order Delay Prediction Dataset |

You can modify the recipes in these scenarios.

- Your schema deviates from the Communications Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.