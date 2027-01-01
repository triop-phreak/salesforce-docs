---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e1ad00144304e76a9be08fa5ec828fffd0e32601fd6a6fecc0ff8337f7d7347
title: Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_advanced_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_advanced_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90269d54219646bbc648ce104645084efdf9badeca3735b94afa4972598af6fb
description: Forecasting allows you to activate sophisticated algorithms that predict the behavior of a specific measurement.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Forecasting

Forecasting allows you to activate sophisticated algorithms that predict the behavior of a specific measurement.

Predicted values are displayed in their relevant dates, and the background color of the forecasting period appears slightly darker, as you can see in this image:

![forecast predictions graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_forecasting_predictions.png)

For optimal forecasting, follow these key principles:

- More data is better — The larger the window of time your forecast is based on, the greater the likelihood for accuracy. For example, querying a weekly data slice from within a single month produces a less accurate forecast than querying daily data from across an entire quarter.
- Recurring patterns — Data that exhibit repeatable patterns yields more accurate and confident forecasts.
- Continuous data — Missing data periods in your query result in an estimation by the forecasting algorithms, which can affect forecast accuracy.
- Minimal number of outliers — Data sets with a minimum number of outlier values yield more accurate and confident forecasts.

When activating forecasting, the platform automatically runs two different forecasting models and selects the one with the highest quality.

The forecasting models use the R Forecasting Package and have two available algorithms:

- ARIMA — [Autoregressive Integrated Moving Average](https://en.wikipedia.org/wiki/Autoregressive_integrated_moving_average)
- ETS — [Exponential Smoothing](https://en.wikipedia.org/wiki/Exponential_smoothing)

The Forecasting Quality Score (FQC) is determined by calculating the [Mean Absolute Scale Error (MASE)](https://en.wikipedia.org/wiki/Mean_absolute_scaled_error) for each of the algorithms and then normalizing it to get a score 1–100. The forecasting method with the highest score is selected.

- **[Activate Forecasting](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_advanced_forecasting_activate.htm&release=264.0.0&type=5)**  
    Forecasting is available within the bar graph widget when using a date dimension (day, month, or week).