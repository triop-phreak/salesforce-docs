---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6c4d49267927b9deeeb1259bd418565428347b69f92c6c7ec7f35bbaf30b09f
title: Drift Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_drift.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_drift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcf1379c182288253938b26fa394d1254f3f1e072e92ba5b626acb9bf85dc761
description: In Data 360, drift monitoring tracks changes in live data and model predictions over time. It compares live inference data with the training data baseline by using the Population Stability Index (PSI). This helps detect shifts in customer behavior, business conditions, or data patterns.
products:
  - Data 360
release: "264"
---
# Drift Monitoring

In Data 360, drift monitoring tracks changes in live data and model predictions over time. It compares live inference data with the training data baseline by using the Population Stability Index (PSI). This helps detect shifts in customer behavior, business conditions, or data patterns.

Track variable drift to measure changes in model inputs, and prediction drift to measure changes in model outputs. Drift monitoring covers live inferences from flows, APIs, prediction jobs, and batch transforms.

## The Importance of Drift Monitoring

Because actual customer outcomes can take months to confirm, drift monitoring signals when model inputs change. Investigate shifts early before they impact business results. Investigate shifts early before they impact business results.

A shift in data distribution doesn't always mean that model performance dropped, but it signals that conditions changed. For example, a churn model can behave differently on a new customer segment, or a lead-scoring model can shift during changing market conditions. Use drift metrics to track these changes and decide whether to monitor, retrain, or update your model.

## Variable Drift: Changes in Input Data

Variable drift occurs when the distribution of live input data shifts away from the training baseline. It signals that one or more variables the model uses have changed.

Examples include:

- A churn model trained on customers aged 20–50 drifts when it starts scoring customers aged 50–70.
- A new campaign drives most leads from social media instead of email and organic search.
- Data quality changes, such as more missing values, new fields, or different data sources.

Use variable drift monitoring to do these things:

- Track aggregated drift over time and see how it changes after model version updates.
- Identify which input variables are drifting and assess their importance to the model.
- Compare each variable's distribution and metrics with the training baseline.

![Model Activity tab shows variable drift charts and metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_variable_drift.png)

The Variable Drift Over Time chart shows how input variable distributions change over time. Lower scores indicate less divergence from the baseline, while higher scores indicate greater divergence that requires investigation.

![Variable Drift Over Time chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_variable_drift_over_time.png)

The Drift by Variable chart shows drift scores across input variables. Use it to identify variables with greater drift, and then open a variable-level breakdown and its drift chart to investigate further. Lower scores indicate stable input data, while higher scores indicate greater drift that requires investigation.

![Drift by Variable metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_drift_by_variable.png)

## Prediction Drift: Changes in Model Output

Prediction drift occurs when the distribution of model predictions changes from the training baseline. It can indicate a change in customer behavior, business conditions, or underlying data patterns.

For example, a lead scoring model that historically flags 20% of leads as hot now flags 50%. This change requires investigation, especially if conversion outcomes haven't changed.

Prediction drift can indicate:

- Model miscalibration, where predictions no longer align with actual outcomes.
- Population shifts, where the model serves a different mix of customers.
- Shifts in underlying data patterns.
- The need to evaluate model retraining.

Use prediction drift monitoring to:

- Track aggregated prediction drift over time and see how model updates affect performance.
- Compare live prediction distributions and metrics against your training data.

![Model Activity tab shows prediction drift charts and metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_prediction_drift.png)

The Prediction Drift Over Time chart shows how the model prediction distributions change over time. Lower scores indicate less divergence from the baseline, while higher scores indicate greater divergence and a reason to investigate.

![Prediction Drift Over Time chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_prediction_drift_over_time.png)

The Drift Score Distribution chart shows the frequency of prediction drift scores across inference runs. Use it to see whether drift is concentrated during specific periods or increasing consistently over time.

![Prediction Score Distribution chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_prediction_score_distribution.png)

## Drift Scores

Drift scores measure how much live data or predictions diverge from the training baseline. A score of 0.0 indicates no measured divergence, while higher scores indicate more divergences. Use these ranges as guidelines.

Thresholds for Prediction and Variable Drift  
| STATUS | SCORE RANGE |
| --- | --- |
| Stable Drift | < 0.1 |
| Moderate Drift | \>= 0.1 and < 0.2 |
| Significant Drift | \>= 0.2 |

A drift score isn't a direct measure of model accuracy. Treat changes in drift as a signal to investigate, and validate performance against actual outcomes when they become available.

## Drift Score Analysis

Drift scores are more useful when there are enough inferences to compare distributions. As a general guideline, wait for at least 200 inferences before you act on a score.

Flow-based inferences can have lower volumes, so their scores can be more useful for tracking trends than for interpreting individual decision periods. Batch inferences and streaming predict jobs typically provide volumes closer to training data, which can make scores more stable.

When inference volume is low, treat scores as directional signals. Watch for sustained trends over several weeks rather than reacting to individual spikes.

## Review Drift for an Activated Model

To review metrics for an activated model, go to the AI Models tab in Data 360 and select the model. On the drift dashboard, check variable drift and prediction drift across day, week, or month to track changes over time.

Each drift card shows these details:

- The current drift score and status such as Stable, Moderate, or Significant.
- A trend indicator that shows whether drift is increasing or decreasing.
- Version markers that show when a new model version was activated.

## Respond to Drift

Moderate or significant drift is a reason to investigate. If the data shift is sustained, consider retraining the model so that it learns from the new data.

Before you decide how to respond, take these steps:

- **Investigate the source.** Use drift charts to see whether a single important variable is changing or whether the shift is broader.
- **Verify sustained drift.** Temporary spikes don't always require action, but a consistent upward trend over several weeks can need investigation.
- **Consider the business context.** A new market segment or campaign channel can be an intentional change that the model learns from. Data quality issues or an unexpected market shift can require a different response.
- **Assess model performance against outcomes.** Use ground-truth results to determine whether the observed drift is affecting performance.

If retraining is appropriate, train the model on an updated dataset, and then activate the new version. Activation updates the drift baseline to reflect the new training data and adds a version marker to the drift trend charts.

## Considerations

- Drift monitoring is available for binary and regression models.
- Supported inference sources include APIs, flows, predict jobs, and batch transforms.
- Generating drift metrics requires at least one active inference job. For models with multiple active jobs, drift scores reflect aggregated data across all active jobs.
- Basic drift charts are available at no additional cost. Drift monitoring consumes Data 360 credits to maintain the drift audit trail as a data lake object (DLO).