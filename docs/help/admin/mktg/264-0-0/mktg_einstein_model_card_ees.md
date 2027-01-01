---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33c33fa9d5355b039a4bfa53ee4bea3f71003139520effb387e50e8c4eb030a6
title: "Model Card: Einstein Engagement Scoring"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_einstein_model_card_ees.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_model_card_ees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c15550111f8d6386faaaa2ddf220118d8f3da98939b856edf1c7321c81d00af8
description: In Marketing Cloud Next, Einstein Engagement Scoring predicts email opens and clicks, subscriber retention, web conversion, and overall engagement for each individual consumer contact.
products:
  - Marketing
release: "264"
---
# Model Card: Einstein Engagement Scoring

In Marketing Cloud Next, Einstein Engagement Scoring predicts email opens and clicks, subscriber retention, web conversion, and overall engagement for each individual consumer contact.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Model Details

The Einstein Engagement Scoring model uses training algorithms, parameters, fairness constraints, and features.

**Person or Organization**

Salesforce Marketing Cloud Next Advanced Edition

**Model Data and Version**

- October 2024
- Minor changes can occur throughout the release
- Major changes are communicated via release notes

**Model Type**

Forecasting, time-series analysis, classification, clustering

**General Information**

The model classifies each score into one of four categories based on customer-defined thresholds or machine-inferred thresholds. The model analyzes an individual subscriber’s historical events and engagement patterns to forecast future engagement scores. The most recent behavior and engagement patterns are emphasized in the predictions. The web conversion model is a classification model with features based on historical web interaction events. The model clusters predicted engagement scores to derive local threshold boundaries to classify contact engagement levels.

**Constraints**

A minimum of one email send is required for a contact to have prediction scores.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Customers that have Data Cloud One enabled and use Marketing Cloud Next Growth or Advanced edition operate from, store, and process customer data in the same location as the customer's Data 360 home organization, without reference to companion organization locations.

## Intended Use

The Einstein Email Engagement Scoring model offers five types of application-specific engagement likelihood for each subscriber. This insight gives you a deeper understanding of your subscribers so that you can fine-tune targeting in future campaigns and sends.

## Relevant Factors

Einstein Email Engagement Scoring analyzes up to 90 days of subscribers’ historical engagement patterns. The engagement history includes these factors.

- Email sends, bounces, and engagement events, including opens, clicks, unsubscribes, and associated timestamps
- User retention and subscription history
- Subscriber web interaction events with associated timestamps, including view, search, profile, and purchase
- Data and metadata about customer sending patterns, including how campaigns are executed
- Categorization thresholds defined by customers when applicable

The engagement history that Einstein Engagement Scoring analyzes excludes these factors.

- Data purchased or collected from third parties
- Demographic data
- Specific content in an email template or rendered email body

## Metrics

Einstein evaluates and monitors model performance metrics to ensure and improve the quality of the model.

Model performance metrics include data such as the model fitness score based on the root mean squared error and mean absolute error, and the data richness score.

## Training Data

You have a customized version of the model that’s trained on your data alone.

## Ethical Considerations

To avoid bias and other ethical risks, the Einstein Email Engagement Scoring model doesn’t include demographic data.

Customers are responsible for interpreting Einstein’s insights, and they must be aware of any assumptions that they make when acting based on the model’s insights. However, adverse outcomes are possible due to model error.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example The model predicted low engagement for a certain segment, so Phil chooses not to send a marketing communication to that set of customers. But if that prediction was inaccurate, Phil inadvertently caused some customers to miss benefits or opportunities.

## Refresh Cadence

Einstein Engagement Scoring scores and models for email are updated weekly. The refresh cadence varies by one to several days.