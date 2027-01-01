---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dafec284faf54121d35abf320b701b64ae41207a4d198b4858ed7afb896cec7
title: Drive Better Decisions with Predictive and Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_and_generative_decisions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_and_generative_decisions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 321092c4998b155ae471fbcd88b4c7f1bdc45db7c70fa8c137397a47cd943e70
description: The Predictive Model reference action in Agentforce enables an AI agent to invoke a predictive model created in AI Models (formerly Einstein Studio). Use the action to generate on-demand, data-driven predictions, interpret the results, and provide recommendations for how to improve an outcome. The integration of predictive and generative AI improves the interpretability of results for taking the best actions.
products:
  - Data 360
release: "264"
---
# Drive Better Decisions with Predictive and Generative AI

The Predictive Model reference action in Agentforce enables an AI agent to invoke a predictive model created in AI Models (formerly Einstein Studio). Use the action to generate on-demand, data-driven predictions, interpret the results, and provide recommendations for how to improve an outcome. The integration of predictive and generative AI improves the interpretability of results for taking the best actions.

Here’s how the reference action works.

- Model Connection, Creation, and Training: First, you connect an existing model or create and train predictive models in AI Models using historical data. These models predict outcomes based on specific input variables, such as customer behavior, sales trends, or service requests.
- Integration with Agentforce: For a predictive model to become available in Agentforce, you need to create a predictive action. Users can then select the right model for their use case and set the necessary parameters for the action.
- On-Demand Predictions: During a user interaction, the agent triggers the Predictive Model reference action. This action sends the relevant data (such as the customer information and interaction context) to the predictive model.
- Prediction Generation: The model processes the input data and generates an output—the prediction. For example, the likelihood of a customer making a purchase to the probability of a service issue occurring.
- Actionable Insights: The prediction is displayed to the agent in a clear and understandable format. In addition to the prediction, the model can provide top predictors that influenced a prediction and actionable recommendations, such as follow-up actions or personalized offers for a customer.
- Enhanced Decision-Making: Predictions and recommendations from models enable users to make better decisions. This can lead to improved customer satisfaction and business outcomes.

Some best practices for setting up the agent action include:

- Identify use cases where predictive AI can be useful by analyzing what questions your users would ask an agent. For example, when predicting churn, users may want to know things such as: "what's the risk of churn for my customer?"
- Build and train models that provide the predictions as answers for these questions.
- Get data from a flow, Apex, a Salesforce record, or directly from the context of the interaction.
- Because actions can be reused, we recommend creating one action per model. In the action setting, you can edit the agent instructions to describe the general purpose of the model. You can also customize the number of top factors and recommendations to display.
- Select the Show in Conversation checkbox for all outputs that you want the agent to display to the user.
- Create recommendation variables to provide dynamic recommendations, such as to suggest a particular upsell offer to maximize long term value. Or, use instructions to trigger an action based on a prediction result, such as a proactive service intervention if the likelihood of an escalation is high.
- Model input values are case-sensitive. If you know that your data can look different from what the model requires, add instructions on how to format the inputs in the way that the model inspects it, such as convert month to a number.
- Customize a topic by adding instructions to guide Agentforce for when to invoke a predictive model and connect it to your topic actions. You can create a new topic or use an existing one. Add instructions to help the agent understand how to answer questions about results provided by the model.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

An topic instuction can look like this:

_“If the user has questions about customer churn, first make sure to get inputs for the model and pass them into the Predict Churn Account action.”_

The model returns an output in JSON. Because you don’t want to display the results in the raw JSON format and want to show the conversational insights instead, you can add this instruction to your topic.

_“Don't show the raw output of the Predict Churn Account action to the user. Summarize the_ _results to the end user in simple English. Use the top predictive factors to explain_ _why the customer has a high or low churn score.”_

- **[Use the Predictive Model Agent Reference Action to Enhance Predictions](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_reference_action.htm&release=264.0.0&type=5)**  
    For an AI agent to provide and interpret outputs from a predictive model, you must create a custom agent action in your org. Let's look at how Agentforce can enhance predictions from a Predicted Attrition model that was created in Model Builder.