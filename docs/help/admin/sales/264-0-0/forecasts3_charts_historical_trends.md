---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0071b66a5bdace4932b3454c79de5fb9848a85615a8b650b1540ae8ffae73d90
title: Finding Trends Across Forecast Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_charts_historical_trends.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_historical_trends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17723927ffc4768a2a5bd3ec11dd30c9b8e3a353b03e6132d2fecc695e44567
description: Evaluate how this forecast period compares to the forecasts at the same point in past periods in the Monthly or Quarterly Trends chart. Understanding your team’s trends helps to gauge whether the team is tracking to hit their sales goals based on performance in previous periods. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained.
products:
  - Sales Cloud
release: "264"
---
# Finding Trends Across Forecast Periods

Evaluate how this forecast period compares to the forecasts at the same point in past periods in the Monthly or Quarterly Trends chart. Understanding your team’s trends helps to gauge whether the team is tracking to hit their sales goals based on performance in previous periods. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To review charts for a forecast, toggle to the Chart view on the forecasts page.

![Charts button on the forecasts page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts1.png)

You have access to charts for your forecasts across all forecast types and any of your subordinates. Here’s a Trends chart example where quota and cumulative category rollups are enabled. Depending on your system setup, your chart can look different.

![Historical Trends chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts_historical_trends.png)

Each bar in the chart represents the same point in time in a previous period (month or quarter). In this example, the Today bar marks 45 days before the end of the current quarter. Other bars show the forecast when 45 days remained in each previous quarter.

Metrics are shown to provide key information as of today. Where applicable, metrics also show the comparison to the last period and the same time last year.

 
| Metric | Description |
| --- | --- |
| Quota Attainment | Closed Won divided by quota. |
| Closed Won | Total value of opportunities that have been won and are now closed. |
| Open Pipeline | Opportunities that haven’t closed. |
| Comparison Point | The number of days remaining in the current period. This number is the point in the period that is used to compare the current period to the previous periods. |

If quota data isn’t available, the metrics that require quota aren’t shown.

## Bar Chart Segments

For quarterly forecast periods, the chart includes five bars (one for each historical period over the last year, and one for today). For monthly forecasts, the chart includes 13 bars (12 bars for each historical month, and 1 bar for today). If you’re new to Salesforce, or only recently enabled historical trending, your chart contains data only for the periods that it has data for.

Each forecast period segment shows opportunities grouped by the forecast category, including indicators for open pipeline and quota targets. Hover over each segment in a past period for details about how that period compares to today’s forecast.

![Forecast Changes chart bar segment detail for past periods](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts_historical_trends_hover_past.png)

Values are calculated as follows.

 
| Metric | Description |
| --- | --- |
| Forecast Amount | The total forecast for the category, including adjustments. This value is shown when viewing the chart with adjustments. |
| Amount Without Adjustments | The total forecast for the category without adjustments. This value is shown when viewing the chart without adjustments. |
| vs Today | The difference in value between the forecast value for the period and the value today. |

Hover over each segment in the Today bar for details about how today’s forecast compares to the same time last period and last year.

![Forecast Changes chart bar segment detail for past periods](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts_historical_trends_hover_today.png)

Values are calculated as follows.

 
| Metric | Description |
| --- | --- |
| Forecast Amount | The total forecast for the category, including adjustments. This value is shown when viewing the chart with adjustments. |
| Amount Without Adjustments | The total forecast for the category without adjustments. This value is shown when viewing the chart without adjustments. |
| vs STLP | The percentage difference from the same time last period, based on time remaining in the period. For example, if there are 20 days remaining in the current period, the comparison is made to the day when there were 20 days remaining in the previous period. If the current period has more days than the last period, the same time last period is the first day of the previous period. For example, 85 days are left in Q4, which has 90 days. But Q3 had 80 days. In this case, the same time last period is calculated using the first day of Q3. |
| vs STLY | The percentage difference from the same time last year, based on the number of days remaining in the period. For example, if 85 days are left in Q3 2023, the comparison is made to the day when 85 days were left in Q3 2022. |

## Summary Table

To review the forecast trends side by side, see the table that shows when viewing the chart. The table shows the data for each category by time segment and includes the percentage change of today’s forecast compared to the same time last period and the same time last year. To jump to the corresponding data in the table, click the bar segment in the chart. 

#### See Also

- [Reviewing Week-to-Week Forecast Changes](https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_changes.htm&release=264.0.0&type=5 "Review how forecasts have changed throughout the current period with the Weekly Changes chart. The chart includes key metrics and a visual representation of changes as the period has progressed. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained.")