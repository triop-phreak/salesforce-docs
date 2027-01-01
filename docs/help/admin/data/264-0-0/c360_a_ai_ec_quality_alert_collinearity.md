---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a492d535834b279e871e792b1c6a3f5733e54528a3d0648c893095a80173ed3
title: Multicollinearity Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_quality_alert_collinearity.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_quality_alert_collinearity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa68a41aa10ebaef67d4a0693f3a5cca2f91c174e429fcc7de11230c48fd2a37
description: Multicollinearity indicates that two or more variables in a dataset are highly correlated (for example, “city” and “postal code”). Because these variables can have a duplicate impact on the outcome, high collinearity can lead to overfitting—the model performs well on training data but could perform poorly on data that the model hasn't been exposed to yet.
products:
  - Data 360
release: "264"
---
# Multicollinearity Alert

Multicollinearity indicates that two or more variables in a dataset are highly correlated (for example, “city” and “postal code”). Because these variables can have a duplicate impact on the outcome, high collinearity can lead to overfitting—the model performs well on training data but could perform poorly on data that the model hasn't been exposed to yet.

## Actions to Consider

To improve results, choose just one variable. Use the most descriptive field (for example, “city”) to make insights more easily interpretable.

## Detection Methodology

Model Builder displays a data alert when the Cramér’s V algorithm that tests for multicollinearity, returns a value of 0.5 or higher for two variables.

## Example

A real estate agency wants to predict house prices for new listings. To achieve this, the agency builds a regression model with these input variables.

- house size (sq. ft)
- number of bedrooms
- number of bathrooms
- age of house
- neighborhood median income
- renovation status

After model training, an alert displays because the ”house size,” “number of bedrooms,” and “number of bathrooms” variables are highly correlated. As a result, the model can’t determine the importance of each variable, leading to unreliable coefficients. To resolve the issue, here are some actions to consider.

- Exclude one of the correlated variables to improve generalization on data that isn’t yet trained. For example, include “house size” and exclude "number of bedrooms" from the dataset.
- Use variable selection techniques, such as principal component analysis (PCA) or lasso regression, to reduce redundancy.
- Retrain the model with an updated dataset.