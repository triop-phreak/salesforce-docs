---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6cd9f6229e8c531b07aa2879b6896bc25ca8cb5c2c12a059cc6eee4257980f
title: Estimated Prediction Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_scorecard_estimated.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_scorecard_estimated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c12465c8fadaf54f8cc5d7c655330cd5137772e87f9883eca11281eef3a8dc97
description: "Sometimes prediction scorecards show Estimated in two places: the Prediction Quality and Distribution of Results."
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Estimated Prediction Results

Sometimes prediction scorecards show Estimated in two places: the Prediction Quality and Distribution of Results.

Before your prediction runs on live data, the Prediction Quality and Distribution of Results graphs are based on a subset of your example data. Data scientists call this subset the _holdout set_.

For your prediction to run on live data, two things must happen.

- Enable your prediction if the recommended action is based on the prediction quality. To see what’s recommended for your prediction, look at the top of your scorecard.
- Wait 1 month after enabling your prediction. You can use the prediction scores on records before a month has passed, but you don’t see live non-estimated results until after one month.

What does it mean to look at estimated results?

- The prediction quality is likely to be higher when the results are estimated than when they're live. Prediction quality improves when the prediction runs on live data.
- The Distribution of Results graph shows the percentage of predictions that are likely to be correct versus incorrect. Contrast this percentage to when the results are no longer estimated when the graph shows you what percentage of predictions are correct versus incorrect. Estimated information is useful but not certain.