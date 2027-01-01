---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26813c855f8a7cbb6ee981b24e0e948e7b97026f380fb6604bdc8b372e306b57
title: Model Evaluation Tab for Binary Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_model_evaluation_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_model_evaluation_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6152a38956ad012da740d8dc116523de4a638f4f455182e87cce24ebea263e9d
description: The Model Evaluation tab provides information about a model's performance, gains and lift, cross-validation results, and coefficient values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Model Evaluation Tab for Binary Classification Use Cases

The Model Evaluation tab provides information about a model's performance, gains and lift, cross-validation results, and coefficient values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to the Model Evaluation Tab

In Performance, click **Model Evaluation**.

![Model Evaluation tab showing overall performance with accuracy analysis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_model_evaluation_category.png)

For model evaluation details, click a subtab.

- **[Overall Performance Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_overall_category.htm&release=264.0.0&type=5)**  
    The Overall Performance tab shows key summary metrics for model quality.
- **[Gain and Lift Charts for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_cumulative_capture_category.htm&release=264.0.0&type=5)**  
    The Gain and Lift charts help you evaluate your model’s ability to predict outcomes and understand the benefit of the model. Using a portion of the data that’s scored and ranked for analysis, the charts measure results obtained with the model compared to random guessing without a model. The greater the gain and the higher the lift, the more effective the model.
- **[Cross-Validation Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_cross_validation_category.htm&release=264.0.0&type=5)**  
    To test a model’s ability to make predictions, Einstein Discovery uses _k_\-fold cross-validation, a process that reduces sampling bias when validating a model. This tab summarizes the results of the cross-validation process for this model, as well as some of the underlying computational details.
- **[Coefficients Tab for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_coefficients_category.htm&release=264.0.0&type=5)**  
    A model uses coefficients to calculate a prediction for a specific observation. You can filter the list of coefficients and also download the data in a CSV file.

#### See Also

- [Metrics for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_category.htm&release=264.0.0&type=5 "The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.")