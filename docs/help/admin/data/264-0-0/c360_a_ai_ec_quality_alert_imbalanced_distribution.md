---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41b2c505346c96d871a0ab311208d869352aac30c4f30a98b2af014ce5421f7
title: Imbalanced Distribution Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_quality_alert_imbalanced_distribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_quality_alert_imbalanced_distribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7fd4acb0a05706da7573e8175af36c90a81644518fd8aab32447409a38a0640
description: Imbalanced distribution indicates a disproportionate ratio of observations in each class of the training data.
products:
  - Data 360
release: "264"
---
# Imbalanced Distribution Alert

Imbalanced distribution indicates a disproportionate ratio of observations in each class of the training data.

## Actions to Consider

Training a model on an imbalanced dataset can result in a less reliable model with biased predictions. When you create a model version, Einstein:

- increases the frequency in the minority class by upsampling the data.
- correct values that reflect an extraordinary, non-recurring, or infrequent event.

## Detection Methodology

Model Builder automatically alerts you when it detects an imbalanced distribution.

## Example

An e-commerce company wants to predict whether its customers will cancel their subscription or churn. To achieve this, the company builds a binary classification model with these input variables.

- customer ID
- monthly cost
- monthly login frequency
- subscription type
- tenure
- churn

After model training, an alert displays because the variable “churn” has a disproportional class distribution, with 95% of customers labeled as active and only 5% as churned. This imbalance can cause the model to favor predicting “active" customers, reducing its ability to accurately identify the ones that churned (high false negatives). To resolve the issue, here are some actions to consider:

- Follow recommendations provided by the alert to balance the dataset.
- Retrain the model with an updated dataset.