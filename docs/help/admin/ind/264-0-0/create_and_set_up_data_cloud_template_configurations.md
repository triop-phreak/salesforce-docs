---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ee471f7adf7fabd75cfe46ff4a4ff2f557b8bfc7e019dd10a5c636e80507536
title: Data Cloud App Template Configuration for Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_and_set_up_data_cloud_template_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_data_cloud_template_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 570f1275d04a9e4fdb98bef6bf4f3feab777f4ded89d9033516740552fa2f360
description: Create and set up a template configuration to build customizable Data Cloud apps that generate predictions for your scoring use case.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Data Cloud App Template Configuration for Predictions

Create and set up a template configuration to build customizable Data Cloud apps that generate predictions for your scoring use case.

- **[Create a Data Cloud Template Configuration](https://help.salesforce.com/s/articleView?id=ind.create_template_configuration_for_data_cloud_app.htm&release=264.0.0&type=5)**  
    Create a Data Cloud template configuration to generate prediction scores for your use case. The template configuration creates a Data Cloud app, an Einstein Discovery model, and preconfigured recipes based on the settings defined in the template configuration.
- **[Select a Dataspace](https://help.salesforce.com/s/articleView?id=ind.select_dataspace_for_data_cloud_template_configuration.htm&release=264.0.0&type=5)**  
    Select the dataspace containing the required data model object for setting up your scoring model.
- **[Select a Data Model Object for Training and Scoring](https://help.salesforce.com/s/articleView?id=ind.configure_data_model_object_for_training_and_scoring.htm&release=264.0.0&type=5)**  
    Select the data model object with data to train your model and get predictions.
- **[Define the Target for the Prediction](https://help.salesforce.com/s/articleView?id=ind.configure_target_variable_for_data_cloud_app.htm&release=264.0.0&type=5)**  
    Define the variable that you want to use as your model’s primary focus for analysis and predictions. Select conditions based on the fields from the object or the data model object with additional features. The scoring model uncovers relationships between the input features and your target variable, and provides insights into maximizing or minimizing your target variable.
- **[Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features_for_data_cloud_app.htm&release=264.0.0&type=5)**  
    An input feature is a field value that can influence prediction. Your features can be account fields, CRM Analytics predefined fields, or fields from the Data Cloud data model object that you’ve selected for training and scoring.
- **[Save Assets to Debug Data Cloud App Installation Failures](https://help.salesforce.com/s/articleView?id=ind.save_assets_to_debug_data_cloud_app_installation.htm&release=264.0.0&type=5)**  
    Save your Data Cloud app assets within the app to maintain access to the assets even if the app installation fails. Use the saved assets to easily debug app installation failures.
- **[Filter Your Training and Scoring Datasets](https://help.salesforce.com/s/articleView?id=ind.filter_training_and_scoring_datasets.htm&release=264.0.0&type=5)**  
    Focus your predictions on a specific subset of the object data by defining filter conditions. Get more useful predictions by excluding the records that are irrelevant to your prediction. Make sure that you have sufficient records in your training and scoring datasets by counting the records. Filtering is optional. You can use the complete dataset for training and scoring.
- **[Store Predictions in Records](https://help.salesforce.com/s/articleView?id=ind.store_predictions_in_records.htm&release=264.0.0&type=5)**  
    View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction in. You can write back predictions only if you’ve trained and deployed the model for a template configuration.
- **[Show Real-Time Predictions and Next Best Action Recommendations by Using AI Accelerator](https://help.salesforce.com/s/articleView?id=ind.configure_ai_accelerator_for_data_cloud_app.htm&release=264.0.0&type=5)**  
    Show prediction scores, suggestions and insights about prediction scores, and Next Best Action recommendations for your batch and real-time use cases by creating an AI Accelerator use case. Customize the configuration of the AI Accelerator use case by defining your own feature extraction settings and Einstein Discovery model. You can create an AI Accelerator use case only if you’ve trained and deployed the model for a template configuration.