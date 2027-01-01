---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c10c344356439912de6231e92bd617b471a36cb67d03699b1f8ca33a3098f28
title: View a Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_model_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 705036c10ddc134a25067a1e958267f5429776ea92728fd325126e15d347ebf4
description: You can view a model deployed in your org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View a Model

You can view a model deployed in your org.

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
    
    The **Overview** tab displays one or more models associated with the selected prediction definition.
    
    ![Overview tab for a prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_models.png)
    
    Each row represents a separately deployed model. For example, under the same prediction definition, you can see different models for different segments. One segment can target won opportunities while another can target lost opportunities.
    
     
    | Column | Description |
    | --- | --- |
    | **Model Name** | Name of the model. Click to view the model. |
    | **Status** | Indicates whether the model is active (**Enabled**) or not (**Disabled**). |
    | **Rank** | Order in which models are executed under a prediction, with 1 being the first to execute. Only one model is used to score against a record. If a prediction has multiple models, then the model in the sequence with the first matching filter is used to score the record. |
    | **Algorithm** | Algorithm used to create this model. See [Edit General Settings for a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_general.htm&release=264.0.0&type=5 "You can edit general settings for a model. View the CRM Analytics dataset and select the algorithm and validation type."). |
    | **Accuracy** | Logistic models only. Cumulative total accuracy for this model. |
    | **RMSE** | Linear models only. RMSE (Root Mean Squared Error) for this model, which is the same as the square root of the models MSE (Mean Squared Error). RMSE measures the difference between the values predicted by the model and the observed (actual) values. You can think of this value as the “standard deviation of errors.” |
    | **Alerts** | Number of alerts associated with the model. See [Configure Model Quality Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_notify.htm&release=264.0.0&type=5 "Models drift when characteristics in the real world data diverge significantly from the training data used to build them. Einstein can send out alert notifications if your model performance falls below configured thresholds. Significant increases in prediction error rates, missing values, or out-of-bounds values can trigger notifications, as well as detected disparate impact among variables being analyzed for bias. You can set alert thresholds, schedule weekly or monthly performance evaluation cycles, and specify who will receive notifications."). |
    | **\# of Predictions** | Total number of predictions made by this model within the org. |
    | **Model Deployed** | Date and time when the model was deployed. |
    | **Creator** | User who created the model. |
2. To view details for a particular model, click its **Model Name**, or choose **View Model Details** from the dropdown.
    
    ![Model details for a prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_view.png)
    
    - **Model Settings** tab: Displays the model threshold, actionable variables, field mappings, and segmentation filters.
    - **Performance** tab: Displays performance metrics when performance is configured for the model.
    - **History** tab: Displays the model’s update history.