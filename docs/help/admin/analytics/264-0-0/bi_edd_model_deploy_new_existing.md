---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4211adeae739e2fe4f669e3aa26f22c597cbb5ddc5d780d7f9bde6258ce2a5f5
title: Select a Target Prediction Definition or Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_deploy_new_existing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_new_existing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 518b6c447e18fd58de731160d4d86b736f6992b569d2d0aadfba4406240c6858
description: "Choose how you want to deploy this model: to a new prediction definition, to an existing prediction definition, or to replace an existing model."
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Select a Target Prediction Definition or Model

Choose how you want to deploy this model: to a new prediction definition, to an existing prediction definition, or to replace an existing model.

![Deploy Model page, showing prediction options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_settings.png)

A prediction definition is a container object that consists of one or more models. For example, you can have two different win rate models for your opportunities—one for small business and one for enterprises. Each model can be deployed to the same prediction definition. Segmentation filters can be used to choose the correct model for the record that is being scored. Later, you can use the Model Manager to change the order of the models in this prediction definition.

1. Select one of the following options:
    
     
    | Option | Description |
    | --- | --- |
    | **Deploy as a new model within a new prediction definition** | Create a prediction definition with this model. Optionally, change the default name of the prediction definition. |
    | **Add model to an existing prediction definition** | Deploy this model to an existing prediction definition that you select. |
    | **Update an existing model** | Replace an existing model. Einstein detects and selects the model that was most recently deployed from a previous version of this model. |
2. Depending on your selection:
    
    - To deploy the model to a new prediction definition, specify the new model name and new prediction definition:
        
        ![Selecting a model to deploy to a new prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_settings_new.png)
    - To deploy as a new model to an existing prediction definition, specify the model name, and then select the target prediction definition from the list:
        
        ![Selecting a model to deploy to an existing prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_settings_existing.png)
    - To replace a deployed model, select the target model from the list.
        
        ![Selecting a deployed model to replace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_settings_replace.png)
3. Click **Next**.
    
    - If you replace a deployed model, you proceed directly to [Review Your Selections and Deploy the Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_review.htm&release=264.0.0&type=5 "Review your deployment settings before deploying the model.").
    - Otherwise, you proceed to [Select Whether to Connect to a Salesforce Object](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_object.htm&release=264.0.0&type=5 "If you deploy this model to a new or existing prediction definition, decide which Salesforce object, if any, you want to associate with the prediction.").