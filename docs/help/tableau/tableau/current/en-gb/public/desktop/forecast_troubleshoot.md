---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a02d3dfb0fb4eda36625e95379473c3277df30eee97dcaec7460ec7bf2ac9b3e
title: Troubleshooting Forecasting
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0479dcf73e892e0ae6e5718c766b64aeec0a8f9d50e8ca0f1da711ef0c42baf0
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# Troubleshooting Forecasting

This topic discusses some issues that may arise as you use forecasting in Tableau.

## Null Forecasts

A null forecast results when you are using forecasting and modify the view in a manner that is incompatible with forecasting. The most obvious indication that you have a null forecast is that no forecast data is displayed in your view and the text No Forecast is displayed. Hover the cursor over this message to see why Tableau is unable to create a forecast:

![A forecast cannot be computed because the option to "Fill in missing values with zeroes" was not selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/forecast_null_indicator2.png)

Another indication is that the Forecast Indicator field on the Marks card shows Actual values, but no Estimate values:

![A blue square represents the actual data in a forecast indicator.](/tableau/current/en-gb/public/desktop/en-gb/Img/forecast_null_indicator.png)

To diagnose a null forecast, open the Describe Forecast dialog box from the Analysis menu (**Analysis >** **Forecast >** Describe Forecast) to see the error message. Then see [Resolving Forecasting Errors](https://help.tableau.com/current/public/desktop/en-gb/forecast_resolve_errors.htm) for a suggested resolution.

Tableau also displays the error message in the Forecast Options dialog box (**Analysis >** **Forecast >** Forecast Options).

Because a forecast cannot be computed for a time series with null date values in the middle, actions that filter data, either explicitly or implicitly can trigger a null forecast. The Keep Only and Exclude commands on tooltips are examples of actions that can filter data implicitly – in some cases, these commands are removed when a forecast is shown. For example, if you have a time series of sales for each quarter from 2008 until 2012 and you exclude the Sales value for the second quarter of 2010, you will get a Null forecast because the time series is irregular. If, instead, you exclude the first quarter of 2008, you have shortened the time series but it remains regular. So, a valid forecast is still possible.