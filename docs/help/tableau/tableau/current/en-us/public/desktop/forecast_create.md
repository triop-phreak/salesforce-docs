---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00730535cca3e5730ece5a70e4c864e9c5fc188f86ccc04f2aa51bfdd40a2dcf
title: Creating a Forecast
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a2e6c68b93e1c088b8fd79cee2046020221316113f5639a5cc5fb2169e1e5c6
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# Create a Forecast

To create a forecast, your view must be using at least one date dimension and one measure.

To turn forecasting on, right-click (control-click on Mac) on the visualization and choose Forecast >Show Forecast, or choose Analysis >Forecast >Show Forecast.

Each of the following examples indicate the structure that supports creating a forecast.

- The field you want to forecast is on the Rows shelf and a continuous date field is on the Columns shelf.
- The field you want to forecast is on the Columns shelf and a continuous date field is on the Rows shelf.
- The field you want to forecast on either the Rows or Columns shelf, and discrete dates are on either the Rows or Columns shelf. At least one of the included date levels must be Year.
- The field you want to forecast is on the Marks card, and a continuous date or discrete date set is on Rows, Columns or Marks.

**Note**: You can also create a forecast when no date dimension is present if there is a dimension in the view that has integer values. See [Forecasting When No Date is in the View](https://help.tableau.com/current/public/desktop/en-us/forecast_no_date.htm).

With forecasting on, Tableau visualizes estimated future values of the measure, in additional to actual historical values. The estimated values are shown by default in a lighter shade of the color used for the historical data:

![A line chart depicting sales trends from 2011 to 2016.](/tableau/current/en-us/public/desktop/en-us/Img/forecast.png)

## Prediction Intervals

The shaded area in the image above shows the 95% prediction interval for the forecast. That is, the model has determined that there is a 95% likelihood that the value of sales will be within the shaded area for the forecast period. You can configure the confidence level percentile for the prediction bands, and whether prediction bands are included in the forecast, using the Show prediction intervals setting in the Forecast Options dialog box:

![A dropdown menu with options for prediction intervals: 90%, 95%, and 99%.](/tableau/current/en-us/public/desktop/en-us/Img/forecast_prediction_intervals.png)

Clear the check box if you do not want to display prediction bands in forecasts. To set the prediction interval, select one of the values or enter a custom value. The lower the percentile you set for the confidence level, the narrower the prediction bands will be.

How your prediction intervals are displayed depends on the mark type of your forecasted marks:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forecast mark type</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Prediction intervals displayed using</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Line</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bands</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Shape, square, circle, bar, or pie</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Whiskers</td></tr></tbody></table>

In the following example, forecast data is indicated by lighter shaded circles, and the prediction intervals are indicated by lines ending in whiskers:

![A scatterplot displaying profit by sales for fiscal years 2010 to 2015.](/tableau/current/en-us/public/desktop/en-us/Img/forecast_scatterplot.png)

## Enhancing Forecasts

For each forecast value, consider verifying the quality or precision of your forecast by dragging another instance of the forecast measure from the Data pane to the Detail shelf on the Marks card and then after right-clicking the field to open the content menu, choosing one of the available options:

![A dropdown menu that displays options for editing the forecast formula, viewing forecast results, and controlling the tooltip.](/tableau/current/en-us/public/desktop/en-us/Img/ForecastEnhance2.png)

For descriptions of these options, see [Forecast Field Results](https://help.tableau.com/current/public/desktop/en-us/forecast_field_results.htm).

You can repeat the process to add additional result types for each forecast value. See "Changing the Forecast Result" type in [Forecast Field Results](https://help.tableau.com/current/public/desktop/en-us/forecast_field_results.htm) for information on changing the result type.

By adding such result types to the Details shelf, you add information about the forecast to tooltips for all marks that are based on forecasted data.

![A forecast tooltip for April 2015 shows sales of $54,753.](/tableau/current/en-us/public/desktop/en-us/Img/ForecastEnhance.png)