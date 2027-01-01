---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 799aa489da5177ea1f335a4fc20abe29e3a6edabf05f8a472e3d97fbb1a3451d
title: Metrics for Binary Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7e8b6fb4e498e8a0658e6a40e2e6c31ae88428bf5ee8016d6e3e03d61226d72
description: The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Metrics for Binary Classification Use Cases

The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.

- **[Overview Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_overview_category.htm&release=264.0.0&type=5)**  
    The Overview tab shows an at-a-glance summary of your model’s quality.
- **[Model Evaluation Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_model_evaluation_category.htm&release=264.0.0&type=5)**  
    The Model Evaluation tab provides information about a model's performance, gains and lift, cross-validation results, and coefficient values.
- **[Threshold Evaluation for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_threshold_evaluation_category.htm&release=264.0.0&type=5)**  
    Threshold Evaluation helps you optimize the threshold value for a model. The threshold value tells your model how to classify a binary outcome. If the calculated probability is above the threshold value, Einstein classifies the outcome one way (such as True or Positive). If the calculated probability is below the threshold value, Einstein classifies the outcome the other way (such as False or Negative).
- **[Prediction Examination Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_prediction_examination_category.htm&release=264.0.0&type=5)**  
    The Prediction Examination tab allows you to interact with the model metrics and see how they stack up against actual outcomes.
- **[View the R Code](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_rcode.htm&release=264.0.0&type=5)**  
    The R code contains the transformations made to your CRM Analytics dataset and scoring code. Inspect the code to examine the underlying details of the model that Einstein Discovery produced. R code is available for Binary Classification models.

#### See Also

- [Evaluate Model Quality](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics.htm&release=264.0.0&type=5 "Model performance metrics reveal quality measures and associated details for a model. Use model performance to evaluate a model's ability to predict an outcome. When ready, you then deploy a model to Salesforce to predict outcomes in production.")