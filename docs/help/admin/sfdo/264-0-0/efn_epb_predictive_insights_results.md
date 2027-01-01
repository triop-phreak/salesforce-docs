---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d219e57c6efd29087cb041d7c804bd471286e66a28f5d608aeac132a3b9e876a
title: Understand EPB Predictive Insights Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_epb_predictive_insights_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_epb_predictive_insights_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bffae97a26a004e8ae5cc4be90a67ab995e5a7cd9a4f331dcb7545b175ab5d81
description: Learn about EPB results for your org.
products:
  - Nonprofit
release: "264"
---
# Understand EPB Predictive Insights Results

Learn about EPB results for your org.

After your predictions are generated, review the predictive insights in the [Einstein Prediction Builder Scorecard](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_scorecard.htm&type=5). Check out big-picture metrics, such as prediction quality and top predictors. Drill in on details, such as impact, correlation, and weight of each predictor.

Predictive insights are displayed on Contact cards for individual constituents. Based on user configuration and consent management settings, the following output can be displayed on Contact cards:

- No results are displayed if the predictive metrics fields are not populated.
- If the Don't Profile field is checked, then a yellow warning icon and a **Don't Profile** badge are displayed on the Predictive Metrics header when predictive metrics are loaded. The Don't Profile field is located on the individual record that the Contact is associated with.

To learn more about your scorecard metrics and prediction quality, see [Einstein Prediction Builder: Understanding Your Scorecard Metrics and Prediction Quality](https://admin.salesforce.com/blog/2020/einstein-prediction-builder-understanding-your-scorecard-metrics-and-prediction-quality).