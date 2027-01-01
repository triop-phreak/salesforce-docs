---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a35618d37ede2b6c50812916503f9b68aaaaf8ff2e83d1ad82100613037ed44b
title: Manage Prediction Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_prediction.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_prediction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1cbc2b52ee53d35d82cd37c59c1ffac690cb1251fada6b00aa0cb7b418ffa66
description: Use the Model Manager to manage prediction definitions in your org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Prediction Definitions

Use the Model Manager to manage prediction definitions in your org.

- **[View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5)**  
    Manage a prediction definition and its associated models.
- **[Configure Automatic Model Refresh for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_refresh.htm&release=264.0.0&type=5)**  
    Use automatic refresh to schedule regular, unattended model updates on a weekly or monthly basis.
- **[Configure Automated Prediction Writeback for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_prediction_field.htm&release=264.0.0&type=5)**  
    Automated prediction writeback saves numeric prediction scores to a field in a Salesforce object. Using this feature requires that you deploy a model that outputs a numerical prediction (regression) or score (binary classification) and for which you can map all model fields back to Salesforce fields. You can use an existing AI Prediction field or create a custom field by specifying a label.
- **[Configure Performance Monitoring for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy.htm&release=264.0.0&type=5)**  
    Configure performance monitoring if you want Einstein Discovery to display performance monitoring charts for a prediction definition. Performance monitoring is available for prediction definitions that use automated prediction writeback.
- **[Configure Model Quality Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_notify.htm&release=264.0.0&type=5)**  
    Models drift when characteristics in the real world data diverge significantly from the training data used to build them. Einstein can send out alert notifications if your model performance falls below configured thresholds. Significant increases in prediction error rates, missing values, or out-of-bounds values can trigger notifications, as well as detected disparate impact among variables being analyzed for bias. You can set alert thresholds, schedule weekly or monthly performance evaluation cycles, and specify who will receive notifications.
- **[Configure the Model Card for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_card.htm&release=264.0.0&type=5)**  
    Model cards help you document and communicate important usage information about your predictions. A model card shows statistics associated with the data that’s used to train the model. It can also show any optional explanations you provide about the prediction’s intended use, design assumptions, target audience, capabilities and limitations, and other relevant information. Disclosing these details helps users to understand predictions and differentiate among multiple predictions. Then they can make ethical, informed decisions about whether a prediction suits their use case.
- **[Analyze Prediction Accuracy with the Einstein Accuracy Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy_analyze.htm&release=264.0.0&type=5)**  
    The Einstein Accuracy Analytics app helps you monitor how well your models predict actual outcomes over time.

#### See Also

- [Get Predictions With Bulk Scoring](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_score.htm&release=264.0.0&type=5 "You can score predictions on multiple records at a time. For example, use bulk scoring to refresh all prediction scores after you deploy an updated model. You can also run bulk scoring on historical data to see how well your model performs. With bulk scoring, you can score all records, a segment of the records, or records that have not reached the completed state.")