---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfaf118ee572f1da1dc6675a66169350d863edbfc53a8b93279d2f5b1b303e9c
title: Cross-Validation Failure Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_quality_alert_cross_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_quality_alert_cross_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 879ea3575474a281aa14ec962cfa207ca40266dd2a8bb4aa4cccfad8d27ee58e
description: Cross-validation evaluates how well a model generalizes to unseen data by splitting the dataset into multiple parts, training the model on some parts, and validating it on others. Failure occurs when training data isn’t large enough, uses too few examples, or has an invalid format, missing values, or outliers.
products:
  - Data 360
release: "264"
---
# Cross-Validation Failure Alert

Cross-validation evaluates how well a model generalizes to unseen data by splitting the dataset into multiple parts, training the model on some parts, and validating it on others. Failure occurs when training data isn’t large enough, uses too few examples, or has an invalid format, missing values, or outliers.

## Actions to Consider

One of the folds in K-fold cross-validation performed very differently from the other folds. Investigate your training data for outliers or anomalous data and filter accordingly.

## Detection Methodology

Model Builder displays an alerts when it detects a significant performance difference in one of the folds.

## Example

A retail brand wants to predict the weekly demand for products in various stores so it can optimize inventory and improve restocking. To achieve this, the retailer builds and trains a regression model using these input variables.

- store ID
- product ID
- price
- promotion
- stock count
- season
- weekly sales

After model training, an alert displays because cross-validation failed. A lack of product, store, or historical sales data in the dataset or data splits for cross-validation can cause failure. To resolve the issue, here are some actions to consider.

- Retrain the model using attribute-rich input variables, such as “product type” or “store type.” Avoid using “product ID” or “store ID.”
- Remove variables such as “end-of-week stock count” that can leak future information, making the model less reliable.
- Use more data if the dataset is too small (too few rows, columns, or both) for cross-validation.