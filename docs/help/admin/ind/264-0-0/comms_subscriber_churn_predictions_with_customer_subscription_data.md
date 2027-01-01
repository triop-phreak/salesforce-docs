---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf3b96ed4f9598a532b2139ce0b190a5fa6b650ef49494498958b2e92fab65ad
title: Subscriber Churn Predictions with Customer Subscription Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_subscriber_churn_predictions_with_customer_subscription_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_subscriber_churn_predictions_with_customer_subscription_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a987f0e16063145bb0cb3c8f24e342b93db02b9354a9f2c1c94e45533f8dec9d
description: Predict your subscribers’ churn with customer subscription data. You can consume the external subscription data to generate training or scoring datasets and then use these datasets to predict subscriber churn.
products:
  - Communications
release: "264"
---
# Subscriber Churn Predictions with Customer Subscription Data

Predict your subscribers’ churn with customer subscription data. You can consume the external subscription data to generate training or scoring datasets and then use these datasets to predict subscriber churn.

- **[Subscriber Churn Factors](https://help.salesforce.com/s/articleView?id=ind.comms_churn_factors.htm&release=264.0.0&type=5)**  
    We considered some recommendations from TM Forum for the churn model. Some recommended factors are relevant to subscriber churn:
- **[Prepare Your External Data for Subscriber Churn Model](https://help.salesforce.com/s/articleView?id=ind.comms_prepare_your_external_data.htm&release=264.0.0&type=5)**  
    To make sure that the factors in the churn model have the latest data, the service provider must update this data from the Billing and Rating system regularly (daily).
- **[Install the Churn Prediction Einstein Discovery Templates](https://help.salesforce.com/s/articleView?id=ind.comms_install_the_churn_prediction_einstein_discovery_templates.htm&release=264.0.0&type=5)**  
    By using the churn-prediction app templates, you can sync external communications data and then consume the data to generate training or scoring datasets and predict churn.
- **[Customize the Factors for the Churn Model](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_factors_for_the_churn_model.htm&release=264.0.0&type=5)**  
    If necessary, you can extract and use factors from your data model by using the current Churn Prediction implementation.