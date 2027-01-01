---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c1f13d0b5d3a2d2ef41a9d5d782e9030da006d144496c40bec82b3c0f4f701d
title: Einstein Engagement Scoring for Mobile Model Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_engagement_scoring_for_mobile_model_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7790b71e4b4b3748fbbc90a59f0599918e4fdae04491963413451416d84e77
description: The model in this card analyzes each contact’s engagement record to assign scores for the contact’s likelihood to interact with mobile messaging.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Scoring for Mobile Model Card

The model in this card analyzes each contact’s engagement record to assign scores for the contact’s likelihood to interact with mobile messaging.

- **[Model Details](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    The Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement predicts engagement using training algorithms, parameters, fairness constraints, features, and other applied approaches.
- **[Intended Use](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    The Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement is intended for these use cases.
- **[Relevant Factors](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    These factors are associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement.
- **[Metrics](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    Einstein evaluates and monitors model performance metrics to ensure and improve the quality of the model. These performance measures are associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement.
- **[Training Data](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    You have a customized version of the model that’s trained on your data alone, unless you’re opted in to use global model data. Data from one Salesforce customer doesn’t affect the behavior for another Salesforce customer. While model training happens for each customer on their data, the initial development of the model is validated with a representative set of pilot customers’ data.
- **[Ethical Considerations](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    Review ethical factors associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement. To avoid bias and other ethical risks, this model doesn’t include demographic data.
- **[Einstein Engagement Scoring for Mobile Model Refresh](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    Understand the refresh cadence associated with the Einstein Email Engagement Scoring model in Marketing Cloud Engagement.

## Model Details

The Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement predicts engagement using training algorithms, parameters, fairness constraints, features, and other applied approaches.

### Person or Organization

Salesforce Einstein for Marketing Cloud Engagement

### Model Date and Version

- August 2020
- Minor changes can occur throughout the release
- Major changes can occur and are communicated via release notes

### Model Type

Forecasting, Time-series analysis, Clustering

### General Information

- Einstein Engagement Scoring for Mobile predicts five types of engagement scores for each individual mobile consumer contact within each customer’s apps.
    - Likelihood to tap on a push notification
    - Likelihood of an inferred open
    - Predicted spending time in the app over the next 7 days
    - Predicted app sessions over the next 7 days
    - Predicted overall, aggregated app engagement
- Push direct open cards show the likelihood of your engaged contacts to open an app directly from a push notification. The trend shows the change in average likelihood for the past 7 days.
- Push indirect open cards show the likelihood of your engaged contacts to open an app after receiving a push notification without tapping the app from the push notification. The trend shows the change in average likelihood for the past 7 days.
- The model further classifies each score into one of four categories based on customer-defined thresholds or machine-inferred thresholds.
- The model analyzes an individual contact’s historical events and engagement patterns to forecast future engagement scores. More recent behavior and engagement patterns are emphasized more heavily in the predictions.
- The model clusters predicted engagement scores to derive local threshold boundaries to classify contact engagement levels.
- Salesforce trains each org’s model using only that customer’s app data. If an org opts in to the Global Models feature, they get the benefit of a wider pool of probabilistic contact matching with a greater range of training data.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_global_data_model.htm&release=264.0.0&type=5 "Einstein intelligence is built on data. The more data Einstein has, the more powerful the resulting predictions. Most organizations don’t have enough data to build their own models. To give you more meaningful predictive AI, Salesforce builds global predictive models that scan for aggregate, anonymous trends across many Salesforce customers. To protect your customer data, your account is opted out of the global data model by default.") about Einstein Global Models in Marketing Cloud Engagement.

### Constraints

- A minimum of 1 push or open event is required for a contact to have prediction scores.

### License

Mobile Engagement Scoring is available to use for Marketing Cloud Engagement customers with any of these editions.

- Corporate Edition
- Enterprise Edition
- Enterprise+ Edition

## Intended Use

The Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement is intended for these use cases.

### Primary Intended Uses

The Einstein Mobile Engagement Scoring model offers five application-specific, predictive engagement scores for each mobile subscriber. These scores help marketers conduct further segmentation or improve targeting on future mobile campaigns and sends.

### Out-of-Scope Use Cases

Anything other than the primary use case is out of scope and isn’t recommended.

## Relevant Factors

These factors are associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement.

### Model Input

Einstein Engagement Scoring for Mobile analyzes up to 90 days of historical engagement patterns of the subscribers. The engagement history includes these factors.

- Push events and reactions, such as push notifications and taps on push notifications, and associated timestamps
- App engagement behavior, such as app opens and time spent in app, and associated timestamps
- Data and metadata about customer sending patterns, including how campaigns are executed
- Categorization thresholds defined by customers when applicable

The engagement history that Einstein Engagement Scoring for Mobile analyzes excludes these factors.

- Data purchased or collected from third parties
- Demographic data that is typically stored in SFMC as data extensions or subscriber or contact attributes
- Specific content within the push notification template or rendered message body

### Model Output

- Up to five types of scores are predicted for each subscriber for each app.
- For each app, the model produces an average score across all subscribers and associated model confidence level.
- The model produces data extensions that contain each subscriber’s predicted scores and the corresponding category.
- The model recommends local thresholds based on your data for each score type.

### Groups

The model doesn’t include demographic data or other data purchased from third-party data providers.

### Environment

The model is trained and deployed in the Marketing Cloud Engagement environment.

## Metrics

Einstein evaluates and monitors model performance metrics to ensure and improve the quality of the model. These performance measures are associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement.

### Model Performance Measures

Model performance metrics include metrics like model fitness score (root mean squared error, mean absolute error) and data richness score.

## Training Data

You have a customized version of the model that’s trained on your data alone, unless you’re opted in to use global model data. Data from one Salesforce customer doesn’t affect the behavior for another Salesforce customer. While model training happens for each customer on their data, the initial development of the model is validated with a representative set of pilot customers’ data.

## Ethical Considerations

Review ethical factors associated with the Einstein Engagement Scoring for Mobile model in Marketing Cloud Engagement. To avoid bias and other ethical risks, this model doesn’t include demographic data.

Salesforce customers are responsible for their interpretation of results generated by the model. Customers must be aware of any assumptions they make when acting based on scores generated by the model. There can be adverse outcomes in certain circumstances. For example, if the model predicts low engagement, a marketer can simply choose not to send a marketing communication. If that prediction were erroneous, certain audiences or individuals can be excluded from access to benefits or opportunities.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example The model predicted low engagement for a certain segment, so Phil chooses not to send a marketing communication to that set of customers. But if that prediction was inaccurate, Phil inadvertently caused some customers to miss benefits or opportunities.

## Einstein Engagement Scoring for Mobile Model Refresh

Understand the refresh cadence associated with the Einstein Email Engagement Scoring model in Marketing Cloud Engagement.

### Scores and Models

Einstein Engagement Scoring scores and models for email are updated approximately weekly. The refresh cadence varies by one to several days based on a customer's individual business unit.