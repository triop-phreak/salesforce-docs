---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2663cd29f76184bfebf1ec933f8854d5d2d710093b0b930467b30878f2a04d9c
title: Prediction Examination Tab for Multiclass Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_prediction_examination_multiclass.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_prediction_examination_multiclass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0c807605c7d2b9039de402d992e8c9d2d8f96e3789f58bd2ca63185c1e21dfd
description: The Prediction Examination tab allows you to interact with the model metrics and see how they stack up against actual outcomes in the training data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Prediction Examination Tab for Multiclass Classification Use Cases

The Prediction Examination tab allows you to interact with the model metrics and see how they stack up against actual outcomes in the training data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to the Prediction Examination Tab

In Performance, click **Prediction Examination**.

![Prediction Examination tab, showing data on examination of the training dataset and prediction details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_prediction_examination_multiclass.png)

## Examination of the Training Dataset

The table displays a random sample of 100 rows of data (observations) in the CRM Analytics dataset used to train the model. Columns in the table represent columns in the training dataset.

## Einstein Prediction Panel

Select a row in the table to display details about the prediction that the model generated for that observation.

 
| Metric | Description |
| --- | --- |
| Predicted Outcome | Outcome that the model predicted for the selected row. |
| Actual Outcome | Outcome that actually occurred (observed) in the training set. |
| Ranked Probabilities | Chart of classes with the probability of each outcome, starting with the predicted outcome (blue bar). |
| Top factors | Features that have the biggest contribution to the outcome. |

#### See Also

- [Metrics for Multiclass Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_multiclass.htm&release=264.0.0&type=5 "The multiclass classification use case is based on categorical variables with 3–10 possible outcomes. The Model Metrics tabs show quality statistics associated with multiclass models.")