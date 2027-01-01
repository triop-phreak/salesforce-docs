---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a5e02bf6c162b035799cfd35f63cbb7ccd0603db8447338d2edbe2a8cb34d5
title: Create and Set Up a CRM Analytics Template Configuration for Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_and_set_up_template_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd790be1982034fd9f926e59861d2bc18060985961a3926237f4fa440ae5cc6e
description: Create and set up a template configuration to build customizable CRM Analytics apps that generate predictions for your scoring use case.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Set Up a CRM Analytics Template Configuration for Predictions

Create and set up a template configuration to build customizable CRM Analytics apps that generate predictions for your scoring use case.

- **[Create a CRM Analytics Template Configuration](https://help.salesforce.com/s/articleView?id=ind.create_template_configuration.htm&release=264.0.0&type=5)**  
    Create a CRM Analytics template configuration to generate prediction scores for your use case. The template configuration creates a CRM Analytics app, an Einstein Discovery model, and preconfigured recipes based on the settings defined in the template configuration.
- **[Select an Object for Training and Scoring](https://help.salesforce.com/s/articleView?id=ind.configure_object_for_training_and_scoring.htm&release=264.0.0&type=5)**  
    Select a standard or custom object with data to train your model and get predictions.
- **[Select a Prediction Duration and Historical Datasets](https://help.salesforce.com/s/articleView?id=ind.configure_prediction_duration_and_datasets.htm&release=264.0.0&type=5)**  
    You can generate prediction of an event happening during a specific time period. The model determines historical trends based on the datasets that you provide.
- **[Add a Dataset to Fine-Tune Your Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_crm_analytics_dataset_additional_features.htm&release=264.0.0&type=5)**  
    To analyze your data better, you can optionally include input features that are in a CRM Analytics dataset.
- **[Define the Target for the Prediction](https://help.salesforce.com/s/articleView?id=ind.configure_target_variable.htm&release=264.0.0&type=5)**  
    Define the variable to use as your model’s primary focus for analysis and predictions. The scoring model uncovers relationships between the input features and your target variable, and provides insights about maximizing or minimizing your target variable.
- **[Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&release=264.0.0&type=5)**  
    An input feature is a field value that can influence prediction. You can select input features from a CRM Analytics dataset, a predefined set of fields, or from the object that you selected for training and scoring.
- **[Save Assets to Debug Analytics App Installation Failures](https://help.salesforce.com/s/articleView?id=ind.setup_debug_configuration.htm&release=264.0.0&type=5)**  
    Save your CRM Analytics app assets within the app to maintain access to the assets even if the analytics app installation fails. Use the saved assets to easily debug app installation failures.
- **[Filter Your Training and Scoring Datasets](https://help.salesforce.com/s/articleView?id=ind.configure_training_and_scoring_datasets.htm&release=264.0.0&type=5)**  
    Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding records irrelevant to your prediction. Ensure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.
- **[Store Predictions in Records](https://help.salesforce.com/s/articleView?id=ind.configure_write_back.htm&release=264.0.0&type=5)**  
    View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction. You can write back predictions only if you’ve trained and deployed the model for a template configuration.
- **[Show Real-Time Predictions and Next Best Action Recommendations by Using AI Accelerator](https://help.salesforce.com/s/articleView?id=ind.configure_ai_accelerator.htm&release=264.0.0&type=5)**  
    Show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations for your batch and real-time use cases by creating an AI Accelerator use case. Customize the configuration of the AI Accelerator use case by defining your own feature extraction settings and Einstein Discovery model. You can create an AI Accelerator use case only if you’ve trained and deployed the model for a template configuration.