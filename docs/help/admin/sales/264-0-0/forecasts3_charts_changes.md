---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 633d22be8ee9bbe96284e0dbed6fe91668022fb1d1405c93e33b17eb46a9b01f
title: Reviewing Week-to-Week Forecast Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_charts_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19164600e92b27eee878247e5b2382d02f6205e9d262b47b4844a84302f7cee4
description: Review how forecasts have changed throughout the current period with the Weekly Changes chart. The chart includes key metrics and a visual representation of changes as the period has progressed. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained.
products:
  - Sales Cloud
release: "264"
---
# Reviewing Week-to-Week Forecast Changes

Review how forecasts have changed throughout the current period with the Weekly Changes chart. The chart includes key metrics and a visual representation of changes as the period has progressed. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To review charts for a forecast, toggle to the Chart view on the forecasts page.

![Charts button on the forecasts page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts1.png)

You have access to charts for your forecasts across all forecast types and any of your subordinates. Here’s a Weekly Changes chart example where quota and cumulative category rollups are enabled. Depending on your system setup, your chart can look different.

![Forecast Changes chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts_changes.png)

Metrics indicate key information as of today. Each metric also includes the percent change from the same time last week.

 
| Metric | Description |
| --- | --- |
| Target | Commit compared to quota. If the commit value is greater than quota, the user is on target to meet or exceed their quota for the period. |
| Commit | Total commit value. In cumulative category rollups, this value includes opportunities in the Commit and Closed forecast categories. |
| Gap to Quota | Quota minus Closed Won, which indicates how much is needed to meet quota. |
| Closed Won | Total value of opportunities that have been won and are now closed. |
| Pipe Coverage | Open pipeline divided by quota. |

If quota data isn’t available, the metrics that require quota aren’t shown. If Einstein Forecasting is enabled and its data requirements are met, additional AI-generated metrics about forecast predictions are shown.

## Bar Chart Segments

Each time segment shows opportunities grouped by their forecast category. If you use single category rollups, open pipeline is represented as a bar segment. For cumulative category rollups, the open pipeline is shown as a dot on the chart. Hover over each segment for details about the changes compared to the previous week.

![Example bar segment hover](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_charts_changes_hover.png)

 
| Metric | Description |
| --- | --- |
| Forecast Amount | The total forecast for the category including any adjustments made. The weekly and monthly changes including adjustments are included below the value. This value is shown when viewing the chart with adjustments. |
| Amount Without Adjustments | The total forecast for the category without adjustments. The weekly and monthly changes without adjustments are indicated below this value. This value is shown when viewing the chart without adjustments. |
| Weekly Change and Weekly Percent | The percentage difference compared to the same time last week. For example, if you’re viewing changes 2 days from the end of the week, the comparison is made to when there were 2 days from the end of last week. |
| Monthly Change | The percentage difference compared to the same time last month, based on time remaining in the month. For example, if there are currently 20 days remaining in the current month, the comparison is made to the day when there were 20 days remaining in the previous month. For example, July has 31 days, while June has 30. Therefore, July 11 is compared to June 10. |

If Einstein Forecasting is enabled and its data requirements are met, the chart includes AI-driven predicted values for future weeks through the end of the period.

## Summary Table

To review the forecast changes side by side, see the table that shows when viewing the chart. The table includes the data for each category by time segment and includes the weekly or monthly change percentage of today’s forecast compared to the same time last week or month. To jump to the corresponding data in the table, click the bar segment in the chart.

#### See Also

- [Finding Trends Across Forecast Periods](https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_historical_trends.htm&release=264.0.0&type=5 "Evaluate how this forecast period compares to the forecasts at the same point in past periods in the Monthly or Quarterly Trends chart. Understanding your team’s trends helps to gauge whether the team is tracking to hit their sales goals based on performance in previous periods. The information that’s available to you in the chart depends on enabled features and how long forecast data is retained. ")
- [Build a Smarter Pipeline with Einstein Forecasting](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_forecasting.htm&type=5&language=en_US)