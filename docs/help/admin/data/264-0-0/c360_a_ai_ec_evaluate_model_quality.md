---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d8e68aedafeef9611d33e48f2cf9900daa1f12677da244412158ecefa9d4c03
title: Evaluate Model Quality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_evaluate_model_quality.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_evaluate_model_quality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bc1a9baa6e0c0d570e4ca08a27c613128f1f07dc23592891ec6b34146a812d9
description: Use training metrics to evaluate the model’s ability to predict an outcome and determine whether it’s ready to activate. Training metrics provide information about how effectively the model understands patterns and relationships within the training data, and indicates its predictive efficacy.
products:
  - Data 360
release: "264"
---
# Evaluate Model Quality

Use training metrics to evaluate the model’s ability to predict an outcome and determine whether it’s ready to activate. Training metrics provide information about how effectively the model understands patterns and relationships within the training data, and indicates its predictive efficacy.

To evaluate model quality, it’s helpful to review key concepts.

- The outcome variable is the goal of the model. It’s the desired prediction or outcome.
- Variables are the input data that the model analyzes to make its predictions.
- Training is the process the model takes to learn patterns and relationships that can be used to make predictions on new, unseen data.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip No model is perfect, and there may be limitations and uncertainties in the predictions made. Always use caution and common sense when interpreting the results of a machine learning model.

## Accuracy

To measure accuracy, Einstein uses r-squared for regressions and area under the curve (AUC) for binary classifications. Based on standard thresholds for performance, Einstein tells you whether the overall accuracy of your model is performant, too low, or too high.

![Model accuracy tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_evaluate_model_quality_accuracy.png)

- Performant means the model is generally accurate.
- Too low means the model isn’t much better than random guessing.
- Too high means the model is perfect or nearly perfect, which indicates potential data leakage or overfitting.

## Top Predictors

The top predictors are the inputs, or variables that have the greatest impact on predicting the outcome.

![Model accuracy tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_evaluate_model_quality_predictors.png)

## Variable Distribution

The distribution of actual, or observed, values in the data for the outcome variable.

![Model accuracy tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_evaluate_model_quality_distribution.png)

- **[Regression Metrics](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_regression_metrics.htm&release=264.0.0&type=5)**  
    Metrics for regressions help evaluate the performance of a model that predicts numerical values for continuous data.
- **[Binary Classification Metrics](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_binary_metrics.htm&release=264.0.0&type=5)**  
    Metrics for binary classification help evaluate the performance of a model that categorizes data into two classes.