---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce03ffd4a0ee31d10a2dba185e5d7b4b960c5465b8f0029dd15df6fa43277d1b
title: Forecasting with Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_forecasting_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_forecasting_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95119c799383cdea09ef13f27d97547fcdf9b986b95e08f7ac8fab8dadf8819
description: Apply forecasting models on historical data to predict future outcomes that guide business decisions. You can choose the forecasting model to use, set how far ahead to forecast, and define the time range to base forecasts on. You can add forecasting to up to three measures in a single visualization. All selected measures use the same forecast settings, such as model type, duration, and prediction interval.
products:
  - Tableau Next
release: "264"
---
# Forecasting with Tableau Next

Apply forecasting models on historical data to predict future outcomes that guide business decisions. You can choose the forecasting model to use, set how far ahead to forecast, and define the time range to base forecasts on. You can add forecasting to up to three measures in a single visualization. All selected measures use the same forecast settings, such as model type, duration, and prediction interval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

This table includes a description of the settings available with forecasting in Tableau Next.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57379e57">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57379e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e57 ">Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e60 ">
              <p>Select the forecasting model to apply. </p><a name="tua_create_viz_forecasting_about__ul_zqp_yff_hhc"><!-- --></a>
              <ul id="tua_create_viz_forecasting_about__ul_zqp_yff_hhc">
                <li>The Holt-Winters model forecasts data with changing trends over time and applies
                  smoothing to generate stable future estimates.</li>

                <li>The Ridge Regression model forecasts data with a mostly linear trend and applies
                  regularization to keep variable weights balanced and reduce overfitting.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e57 ">Forecast Periods</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e60 ">Set the forecast duration based on the chart’s time interval, such as days,
              weeks, or months.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e57 ">Replace missing values (nulls) with zeroes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e60 ">Choose whether to fill missing data points with zeroes in the forecast.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e57 ">Ignore Last</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e60 ">Specify the number of most recent periods to exclude from the data used in
              forecasting, based on the chart’s time interval.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e57 ">Show prediction intervals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e60 ">Set the percentage for the shaded area where the forecasted values are expected
              to fall. A higher percentage produces a wider shaded range that represents a higher
              likelihood that the actual values fall within that range. For example, if you select
              95%, the model expects the actual values to fall within the shaded area with 95%
              likelihood.</td>

          </tr>
        </tbody>
      </table>

## Visualize Future Trends with Forecasting

In Tableau Next, you can add forecasts to charts that contain a date value and one or more measures. Project sales for multiple segments of the same metric in a single chart, or related metrics across distinct charts within one visualization. For example, create a visualization with projected total sales orders in one line chart, and include another chart that breaks down the sales forecast by segment for a more targeted comparison.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57379e188">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e188 ">To add forecast data in a Tableau Next visualization:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57379e188 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

1. In a chart visualization, from the Data pane, drag the Order Date field onto **Columns**.
2. From the Order Date menu, click **Date Value** and choose a time interval, such as **Quarter**.
3. From the Data pane, drag Sales onto **Rows**.
4. In the Analytics section, drag Sales onto **Forecast**.
5. Optionally, to visually differentiate forecast lines by segment in the same chart, drag Segment onto **Color**.
6. To adjust forecasting settings, click **Forecast**.
    1. Select a forecasting model to apply.
    2. Set the forecast length to specify how far the projection extends.
    3. To fill missing data points with zeroes, select **Replace missing values with zeroes**. Otherwise, leave it unchecked.
    4. To show the range of likely values as a shaded area around the forecast line, select **Show prediction intervals**.
    5. Set the percentage value for the shaded area.
7. Click **Apply**.

![Line chart that shows projected monthly sales order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_forecast.png)

## Tableau Next Forecasting: Limitations

Review these limitations before applying forecasting to Tableau Next visualizations.

- Forecasting supports Date Values only.
- Forecasting isn’t supported on charts that include reference lines.
- Forecasting requires at least three data points at the aggregation and group levels you select. For example, you need at least three months of data for monthly forecasting or three years of data for yearly forecasting.
- If your visualization includes grouping fields, each group requires at least three data points. If any group doesn't meet this requirement, Tableau Next can't generate a forecast for the visualization.