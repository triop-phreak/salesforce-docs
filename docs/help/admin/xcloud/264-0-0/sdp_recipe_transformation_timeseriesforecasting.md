---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07fb82862c4f4b904f8efeefefed09eb60ad760d6ebb41337e561de8c8cd8140
title: "Time Series Forecasting Transformation: Forecast Measures"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transformation_timeseriesforecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_timeseriesforecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87f20c2f04275599ebfe2851b36d58fafb7fb20d58f9015efd7d7584e703e6ed
description: In Salesforce Data Pipelines, make decisions today based on forecasts about tomorrow with time series forecasting. A time series forecast takes an ordered series of points and intelligently forecasts the next values. For example, estimate units sold for the next 4 quarters based on the last 5 years of sales. Use the Time Series Forecasting transformation in a Data Prep recipe to run forecasts based on historical data and seasonality.
products:
  - Cross Cloud
release: "264"
---
# Time Series Forecasting Transformation: Forecast Measures

In Salesforce Data Pipelines, make decisions today based on forecasts about tomorrow with time series forecasting. A time series forecast takes an ordered series of points and intelligently forecasts the next values. For example, estimate units sold for the next 4 quarters based on the last 5 years of sales. Use the Time Series Forecasting transformation in a Data Prep recipe to run forecasts based on historical data and seasonality.

### Required Editions

## Time Series Forecasting Transformation: Forecast Measures

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24404e44">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e44 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e44 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In a Transform node of a Data Prep recipe, use the toolbar to click the Time Series Forecast button (![Time Series Forecasting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_forecast_button.png)).
    
    ![The Time Series Forecasting panel shows all the options that you can set up to forecast measures.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_timeseriesforecast.png)
2. In Columns to Forecast, select which columns to aggregate and forecast.
    
    For example, sum and forecast opportunity Amount. You can also aggregate unique values of text (dimension) and dates. For example, forecast count of unique Account Name.
    
    ![Time series setup panel showing aggregate selection for column to forecast.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_timeseriesforecasting_aggregate.png)
3. Optionally, in Group Rows, select groups to forecast by. For example, forecast by region.
4. In Date for Time Series, select a date column and a date grouping. For example, Close Date year-month.
5. In Forecast Period, specify your forecast outlook.
    
    ![Time series setup panel showing forecast period fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_timeseriesforecasting_forecastPeriod.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:15.94896331738437%">
              <col style="width:84.05103668261563%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24404e106">Forecast Period Fields</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24404e108">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Forecast Period Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e106 "><samp class="parmname">Time Period to Ignore</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e108 ">
                  <p>Choose what happens when data is incomplete, such as ignore a time period
                    with only partial data. For example, ignore the last time period when
                    forecasting by month while data for the current month is still being collected
                    so it doesn’t influence your forecast. Incomplete data can lead to a
                    misleading forecast. </p>
                  <ul>
                    <li><strong class="uicontrol">None (Include all data)</strong> uses all data
                      available.</li>
                    <li><strong class="uicontrol">Last Time Period</strong> uses data up to—but not
                      including—the last time period.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Forecast Period Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e106 "><samp class="parmname">Forecast Outlook</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e108 ">
                  <p style="margin-bottom:0;"><strong class="uicontrol">Rolling</strong> sets forecast length starting at recipe run
                    date, such as rolling 3 months. </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Forecast Period Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e106 "><samp class="parmname">Forecast Length</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e108 ">
                  <p>Specify length of forecast from recipe run date. Forecast length is the
                    number of future time periods you want to forecast for. </p>
                  <p>For example, if date grouping is year-month, then a rolling forecast length
                    of 3 represents the next 3 months. If date grouping is year, then a rolling
                    forecast length of 3 represents the next 3 years.</p>
                  <p style="margin-bottom:0;">More data is predicted if there’s a gap between the dataset’s most recent
                    date and the current period. For example, if your data isn’t updated for two
                    months and you’re forecasting out 3 months, then 5 months of data is
                    predicted. Say your data hasn’t been updated since October and it’s now
                    December, and you’re forecasting out 3 months, then you’ll get a forecast
                    until March of next year.</p>
                </td>
              </tr>
            </tbody>
          </table>
6. Optionally, use More Options to further modify the time series forecast.
    
    ![Time series setup panel showing more options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transformation_timeseriesforecasting_moreOptions.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:15.94896331738437%">
              <col style="width:84.05103668261563%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24404e160">Options</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24404e162">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e160 "><samp class="parmname">Seasonality</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e162 ">
                  <p>Periodic fluctuations that occur around the same time every year. </p>
                  <ul>
                    <li>For example, if sales fluctuate quarterly, select <strong class="uicontrol">4</strong>
                      (quarters in a year) and use a date grouping of year-quarter. </li>
                    <li>Choose <strong class="uicontrol">Auto</strong> so Data Prep determines the best
                      seasonality for you. </li>
                    <li>Choose <strong class="uicontrol">None</strong> if seasonality doesn’t apply. </li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e160 "><samp class="parmname">Model</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e162 ">
                  <p>Model used to forecast values.</p>
                  <p>You can use one of these models.</p>
                  <ul>
                    <li><strong class="uicontrol">Additive</strong> uses Holt-Winters Additive method. Use
                      this method when the seasonal variations are roughly constant throughout the
                      series.</li>
                    <li><strong class="uicontrol">Multiplicative</strong> uses Holt-Winters Multiplicative
                      method. Use this method when the seasonal variations change proportionally
                      to the average (level of the series).</li>
                    <li><strong class="uicontrol">Auto</strong> selects the most accurate forecast
                      method.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e160 "><samp class="parmname">Generate Confidence Interval</samp></td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24404e162 ">
                  <p>To account for errors in forecasts, select an 80% or a 95% confidence
                    interval.</p>
                  <p>A confidence interval provides a range of values for each forecast based on a
                    certain level of confidence — the higher the confidence level, the
                    wider the range.</p>
                  <p style="margin-bottom:0;">Creates two columns for the low and high values of the confidence interval.
                    For example, the column names for a 95% confidence interval are column_name
                    (Low 95) and column_name (High 95).</p>
                </td>
              </tr>
            </tbody>
          </table>
7. To add the transformation to the Transform node, click **Apply**.
8. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
9. Save the recipe.

Run the recipe to see forecasts. Each forecast column shows the results for every time period, including the historical ones. For example, the Rows Forecast and the Sum of Amount Forecast columns show the forecasts. To combine the forecasts for future periods with the historical values in a column, use a Coalesce formula for each number (measure)—similar to this one.

```
coalesce(COUNT_Rows, COUNT_Rows_forecast)
```

The historical values and forecasts appear in a column.

![Combine the actual values with the six forecasts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_forecast_results.png)