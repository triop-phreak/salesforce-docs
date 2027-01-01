---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245b067e3a2580e5d91098b6253d0ee68c95ec76bd997faf783381c0ebe82143
title: Prediction Results on Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_results_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_results_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1291c7831054ec85d568c3c251ace11eadd482ba709ffad20ca5391ce395c2a0
description: Einstein Prediction Builder answers questions about the future of your business. How much is the deal likely to be worth? Which customers are likely to renew their subscription? You get answers in the form of scores on records and insights.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Prediction Results on Records

Einstein Prediction Builder answers questions about the future of your business. How much is the deal likely to be worth? Which customers are likely to renew their subscription? You get answers in the form of scores on records and insights.

Whether you’re an admin or a user who takes action on prediction results, you can view prediction scores on records. Three types of results can appear on records: prediction scores, top predictors, and confidence range.

## Prediction Scores

Prediction scores are the numbers returned by a prediction. Scores are saved in a custom field that’s created when the prediction is built (1).

![Prediction score on a record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_record_score.png)

For yes/no predictions, such as, Is this product likely to sell? the score is a number from 0 through 100 that represents the likelihood of a yes.

For numeric predictions (Beta), the score is the actual predicted value. If you’re predicting revenue in dollars, a score of 1,715,000 is the predicted revenue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Top Predictors

If a prediction and the record page layout show the Einstein Predictions component, you see top predictors on records. Top predictors are fields (and in some cases their values) that influence a score the most. For example, a top predictor of the likelihood to renew a subscription can be Industry is Technology.

![Einstein Predictions component showing top predictors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_top_predictors_blank.png)

If a top predictor value is blank, it means that the field being blank is a good predictor. For example, Competitor is blank indicates that the Competitor field is a top predictor of the outcome when it's not populated.

## Confidence Range

Numeric predictions (Beta) that show the Einstein Predictions component on records also display a confidence range. This range shows the low and high values of the actual score. For example, a score of 420,000 could have a confidence range of 398,000–446,000.