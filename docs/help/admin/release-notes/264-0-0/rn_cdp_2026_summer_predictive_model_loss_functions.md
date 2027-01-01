---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2111c16fbc85c6e7d293e9be40206c9a97e33ad7949937005d8c8ec15f34021d
title: Predict Numeric Outcomes with Advanced Regression Loss Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_predictive_model_loss_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_loss_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ee87bd7c6893ab54be73eeb645a51b502aba6d789947b6454b10151af1789b
description: Analyze skewed data and predict specific percentiles rather than average values by selecting the Gamma or Quantile regression loss function in Model Builder. Using a loss function that aligns with your prediction goal enables the model to prioritize predictions that matter for the use case.
products:
  - Cross Cloud
release: "264"
---
# Predict Numeric Outcomes with Advanced Regression Loss Functions

Analyze skewed data and predict specific percentiles rather than average values by selecting the Gamma or Quantile regression loss function in Model Builder. Using a loss function that aligns with your prediction goal enables the model to prioritize predictions that matter for the use case.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in August 2026.

**Why:** Different business scenarios require different prediction approaches. Standard regression models excel at predicting average values, but they struggle with skewed outcomes or target percentiles. Specifying an advanced loss function helps predict right-skewed outcomes. For example, customer spend or insurance claim amounts, or target specific metrics like the 90th percentile of delivery times.

**How:** In Data Cloud, go to the AI Models tab and add a predictive model with regression capabilities. During model setup, select an algorithm that supports Gamma or Quantile loss, and then select the loss function that best matches your prediction goal. Train the model and review its performance metrics.

Which loss function do I select?

- Squared Error: Use it to predict the average expected value and want a general-purpose loss function.
- Gamma: Use when the target is positive and right-skewed. For example, customer spend, claim amounts, or revenue, where a small number of observations can have much larger values.
- Quantile: Use it to predict a specific percentile of the target distribution rather than its average. For example, the 90th percentile of customer spend or the 75th percentile of delivery time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)
    
    Note Gamma and Squared Error models use the standard regression metrics, including MAE, MSE, RMSE, and R². Quantile models use Pinball Loss and Coverage, which are designed to evaluate percentile predictions rather than average predictions.

![Model Builder showing the loss functions options during algorithm selection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_loss_functions.png)