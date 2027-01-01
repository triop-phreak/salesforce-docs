---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 541784fb2c3a04ab14f4bd044f20415c9ddcee9df8acf3cfd6e4ff8d806a1cd7
title: Get Predictions, Prescriptions, and Top Predictors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_utilize.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_utilize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2064997fcce581b3f38c1472e4d2658bd23e903d661cdd4076e30b701df51047
description: Put your predictive AI models into action. After a model is activated, use it to get inferences—predictions, prescriptions, and top predictors—from your Salesforce workflows. Get inferences on demand, in batches, and in streams. Use them in flows, prediction jobs, batch data transforms, agents, and prompt templates. Get them programmatically in Apex and REST applications.
products:
  - Data 360
release: "264"
---
# Get Predictions, Prescriptions, and Top Predictors

Put your predictive AI models into action. After a model is activated, use it to get inferences—predictions, prescriptions, and top predictors—from your Salesforce workflows. Get inferences on demand, in batches, and in streams. Use them in flows, prediction jobs, batch data transforms, agents, and prompt templates. Get them programmatically in Apex and REST applications.

- **[Actionable Variables and Prescriptions](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_actionable_variables_prescriptions.htm&release=264.0.0&type=5)**  
    In AI Models (formerly Einstein Studio) Model Builder, which uses data from Data 360, actionable variables are fields in a model created from scratch (AI-created) that you can change to influence a predictive outcome. In constrast to other fields that you can't change, such as a customer's location, gender, and age, actionable variables can be changed. These variables are important because they provide suggested actions (prescriptions) that users can take for more succesful outcomes.
- **[Use Outputs from Predictive Models](https://help.salesforce.com/s/articleView?id=data.c360_a_get_predictions_from_your_model.htm&release=264.0.0&type=5)**  
    There are many ways in which you can consume predictions, prescriptions, and top factors returned from predictive models.
- **[Transform Data with Predictions and Prescriptions](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_batch_transform_append_predictions.htm&release=264.0.0&type=5)**  
    Enrich a data model object (DMO) with outputs. Use a data transform to add predictive and prescriptive intelligence to your data. Run data transformations and save the outputs, such as prediction scores, on a DMO. Use each row of the output to create derived columns and run calculations. You can also build data visualizations using output data saved on the DMO in other Salesforce applications, such as in Tableau, CRM Analytics, and app templates.
- **[Use Predictions in Flow Builder](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_flow_builder_predictions.htm&release=264.0.0&type=5)**  
    Create automation using outputs from an activated model for decision-making. Predictive models that are activated in AI Models (formerly Einstein Studio) are surfaced in Flow as actions. You can use all flow types and choose a flow based on your goal. For example, if a business process requires user input or you want to display specific data to users, use a screen flow. If you want to automate possible actions to take after a record is created, updated, or deleted, use a record-triggered flow.
- **[Use Predict Jobs](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_prediction_job_get_predictions.htm&release=264.0.0&type=5)**  
    A predict job enables an active model to write predictive outputs to a data model object (DMO). Create a streaming or batch job in Model Builder and use the model's outputs in Salesforce workflows.
- **[Get Predictions in REST APIs](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_rest.htm&release=264.0.0&type=5)**  
    Use the Salesforce Data 360 Connect REST API to programmatically interact with predictive models. Get predictions, top factors, and prescriptions using the predict endpoint.
- **[Get Predictions in Apex](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_apex.htm&release=264.0.0&type=5)**  
    Use Apex code to get predictions, top factors, and prescriptions from a no-code model in Model Builder.
- **[Use Predictive AI with Agents and Prompt Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_generative.htm&release=264.0.0&type=5)**  
    Use predictive intelligence to power agents and prompt templates in Agentforce solutions.
- **[Use Real-Time Predictions to Drive Personalized Recommendations](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_personalized_recommendations.htm&release=264.0.0&type=5)**  
    Predictive models in AI Models (formerly Einstein Studio) can generate real-time predictions to inform personalized recommendations in Salesforce Personalization. The integration enables the delivery of customized experiences, which can boost engagement. Predict the customer lifetime value annual spend, or likeliood to purchase and use your model's predictions in a Personalization Decision targeting rule to serve up different content recommendation strategies.