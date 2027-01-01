---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77f40a68c0d412e76b5670f55772d69ae248bb9a181ccebb8fcea7c6e5c93abc
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_app_assets_opportunity_lead_score_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_assets_opportunity_lead_score_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c18df41b3188c53dd6159d138d600a90081a8a5fa3a0fe085cf5b4e4dd5173
description: The CRM Analytics app that you created to predict leads and opportunities contains preconfigured recipes that generate datasets and a model.
products:
  - Automotive
release: "264"
---
# CRM Analytics App Assets

The CRM Analytics app that you created to predict leads and opportunities contains preconfigured recipes that generate datasets and a model.

## Recipes and Datasets for Opportunity Scoring

The CRM Analytics app installed based on the template configuration that you created contains this preconfigured recipe.

  
| Recipe | DESCRIPTION | output |
| --- | --- | --- |
| Get Example and Prediction Sets | This recipe combines data from Opportunity, Opportunity Line Items, Opportunity Preferred Seller, Service Appointment, Task, Event, Campaign, Campaign Member, and Opportunity Contact Role to create Example and Prediction Datasets. The Example Dataset includes opportunities created between the last year and 30 days before the current date, used to train the Einstein model on the IsWon field. The Prediction Dataset consists of opportunities created in the past 30 days. The Einstein model generates score for these opportunities | Example and Prediction Datasets |
| Get Opportunity Conversion Score | This recipe uses the Prediction Dataset created from the "Get Example and Prediction Sets" recipe, and uses the Einstein model to score the opportunities present in the dataset, and writes back the scores to the selected writeback object. | Writes back the scores to the selected writeback object. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Note: Get Opportunity Conversion Score recipe must be scheduled to run at the same frequency as 'Get Example and Prediction Sets' recipe.

Modify the recipe for any of these circumstances.

- Your schema deviates from the Automotive Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

## Recipes and Datasets for Lead Scoring

  
| Recipe | DESCRIPTION | output |
| --- | --- | --- |
| Get Example and Prediction Sets | This recipe combines data from Lead, Lead Line Items, Lead Preferred Seller, Service Appointment, Task, Event, Campaign, Campaign Member to create Example and Prediction Datasets. The Example Dataset includes leads created between the last year and 30 days before the current date, used to train the Einstein model. The target variable is created using ConvertedAccountId or ConvertedOpportunityId field based on the user selection. The Prediction Dataset consists of all the leads created in the past 30 days. The Einstein model generates score for these leads. | Example and Prediction Datasets |
| Get Lead Conversion Score | This recipe uses the Prediction Dataset created from the "Get Example and Prediction Sets" recipe, and uses the Einstein model to score the leads present in the dataset, and writes back the scores to the selected writeback object. | Writes back the scores to the selected writeback object. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Note: Get Lead Conversion Score and Predictors recipe must be scheduled to run at the same frequency as 'Get Example and Prediction Sets' recipe.

Modify the recipe for any of these circumstances.

- Your schema deviates from the Automotive Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Einstein model. The Model and Dataset node of the Get Lead Conversion Score or Get Opportunity Conversion Score recipe uses this model to generate predictions.