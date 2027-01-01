---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed952a123da6afa674c707d1a070b2da14b226cbf60237520e179b4ffc979ed1
title: Predictive Model Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_model_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_model_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9a48d10792b59c976da9d2216765f398a7fc9ef57fffe8d0942fde0c6ae932
description: Your prediction’s scorecard shows the predictive model type that was used to build your prediction. Einstein Prediction Builder tests multiple predictive models and chooses the one that performs best based on your data. The models we test depend on the type of field that you’re predicting.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Predictive Model Types

Your prediction’s scorecard shows the predictive model type that was used to build your prediction. Einstein Prediction Builder tests multiple predictive models and chooses the one that performs best based on your data. The models we test depend on the type of field that you’re predicting.

![Predictive model type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/custom_ai_prediction_builder_model_type.png)

Predicting a true/false field is a binary classification problem. For this type of prediction, Einstein tests these model types.

- Random Forest
- Logistic Regression

Predicting a number field is a regression problem. For this type of prediction, Einstein tests these model types.

- Random Forest
- Linear Regression