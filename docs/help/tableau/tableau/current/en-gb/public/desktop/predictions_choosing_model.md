---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a4a2ab6f6fea9ad94bac93fe9b6e0d9e92faeabf0b20f83d13c62ffd8ad505a
title: Choosing a Predictive Model
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/predictions_choosing_model.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/predictions_choosing_model.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25feb6ffdc0039c7757a7a6c9555dce2b3080528ec33dabedd0beb47d0c9ea18
description: Choose a predictive model among linear, regularized, and Gaussian process regression.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Choosing a Predictive Model

Predictive modelling functions support linear regression, regularised linear regression and Gaussian process regression. These models support different use cases and prediction types, as well as having different limitations.

## Supported models

### Linear regression

[Linear regression](https://en.wikipedia.org/wiki/Linear_regression) (also known as ordinary least squares regression, or OLS) is best used when there are one or more predictors that have a linear relationship between the prediction and the prediction target, they aren't affected by the same underlying conditions, and they don't represent two instances of the same data (for example, sales expressed in both dollars and euros). Linear regression is the default model for predictive modelling functions in Tableau; if you don't specify a model, linear regression will be used. You can explicitly specify this model by including **"model=linear"** as the first argument in your table calculation.

#### Example:

`MODEL_QUANTILE(   "model=linear",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### Regularised linear regression

[Regularised linear regression](https://en.wikipedia.org/wiki/Regularized_least_squares) is best used when there's an approximate linear relationship between two or more independent variables – also known as [multicollinearity](https://en.wikipedia.org/wiki/Multicollinearity). This is frequently observed in real-world data sets. To use this model instead of the default linear regression, include **"model=rl"** as the first argument in your table calculation.

#### Example:

`MODEL_QUANTILE(   "model=rl",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### Gaussian process regression

[Gaussian process regression](https://en.wikipedia.org/wiki/Gaussian_process) is best used when generating predictions across a continuous domain, such as time or space, or when there is a nonlinear relationship between the variable and the prediction target. Gaussian process regression in Tableau must have a single **ordered** dimension as a predictor but may include multiple **unordered** dimensions as predictors. Note that measures can't be used as predictors in Gaussian process regression in Tableau. To use this model instead of the default linear regression, include **"model=gp"** as the first argument in your table calculation.

**Note:** An _ordered_ dimension is any dimension whose values can be sequenced, such as MONTH. An _unordered_ dimension is any dimension whose values don't have an inherent sequence, such as gender or colour.

#### Example:

`MODEL_PERCENTILE(   "model=gp",   AVG([Days to Ship Actual]),   ATTR(DATETRUNC('month',([Order Date])))   )`

  

As a simple heuristic, you can use the below criteria for selecting your model:

- **Linear regression (default):** Use when you have only one predictor which has a linear relationship with your target metric.
- **Regularised linear regression:** Use when you have multiple predictors, especially when those predictors have a linear relationship to the target metric and those predictors are likely affected by similar underlying relationships or trends.
- **Gaussian process regression:** Use when you have time or space predictors, or when you're using predictors that might not have a linear relationship with the target metric.