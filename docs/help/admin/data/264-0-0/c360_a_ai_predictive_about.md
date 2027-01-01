---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3b598578b3cd16ca8743190bc12932e0c7a3fef723031b48a137ec9a185137a
title: Key Concepts for Predictive AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f14bec142d834942918e00d52b0d5ce57ad4de42d49ea5c4c9b352c125bd00
description: Learn key concepts for working with predictive models in AI solutions.
products:
  - Data 360
release: "264"
---
# Key Concepts for Predictive AI

Learn key concepts for working with predictive models in AI solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Predictive Models

A predictive model is a custom statistical tool that predicts future business outcomes based on trends and patterns in past results, plus current business data. The model’s equation is the result of a thorough statistical analysis of past data with known outcomes, powered by machine learning and AI. Predictive models are used extensively around the world—across industries, organizations, disciplines—and they’re involved in so many aspects of everyday life. Businesses use predictive models to integrate data-driven decision making throughout all levels and functions of their organization.

## Predictions

A prediction is a derived value, produced by a predictive model, that represents a possible future business outcome. An outcome is the business result you’re trying to understand and improve. An outcome is typically a key performance indicator (KPI), such as sales margin or opportunity wins. A prediction represents an output value that the model generates based on the provided input values (predictors).

Although the future is unknown and uncertain, a prediction can reduce that uncertainty by providing a value that falls within a calculated range of probability. When it does occur, the actual outcome can differ from the predicted outcome. This is expected. We measure the accuracy of the prediction by how small or large this difference is.

## Top Predictors

Top predictors are the conditions that most significantly drive the predicted outcome. If requested, top predictors are returned from a predictive model in decreasing order of magnitude. A condition is a data value associated with a column. Predictors are also known as predictor variables or independent variables.

## Prescriptions

A prescription is a suggested action that a user can take to improve the predicted outcome. The prescription affects the predicted outcome, not necessarily the actual one. Prescriptions are associated with variables over which users have some discretionary control or influence, such as the shipping method or a subscriber’s membership level. By enacting Einstein's suggestions, users can increase their chances of a more favorable outcome.

## Predictive Models at Run Time

A predictive model organizes data by variables and records. A variable is a category of data, such as a field in a Data Model Object (DMO). A model has inputs (values for predictor variables) and outputs predictions for the outcome variable, along with additional information if requested.

![Predictive model showing predictor variables as input and a prediction as an output](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_about.png)

Optionally, a prediction request can be configured to include top predictors and prescriptions in the response.

## How Do Predictive Models Differ from Generative Models?

Both are AI models, but they’re designed and built for different purposes. Predictive models are trained by machine learning on historical data to make predictions or decisions according to input data. Generative models create content according to input data from prompt instructions. For a detailed comparison between predictive and generative AI, see [Discover AI Techniques and Applications](https://trailhead.salesforce.com/content/learn/modules/data-fundamentals-for-ai/discover-ai-techniques-and-applications) in the [Data Fundamentals for AI](https://trailhead.salesforce.com/content/learn/modules/data-fundamentals-for-ai) module in Trailhead. For more about generative models, see [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help:_ AI Glossary](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_glossary.htm&release=264.0.0&type=5 "Familiarize yourself with terminology that is commonly associated with predictive AI in AI Models (formerly Einstein Studio).")