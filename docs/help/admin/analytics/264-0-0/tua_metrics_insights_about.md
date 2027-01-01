---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f12ade4dfa51c1a1c32e1d64b4b234580b9e8b012ee983b0b63f45a7396dd66
title: Metric Insights in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metrics_insights_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metrics_insights_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b181fe03102c808bd1809a9d7e0285f166b786b1820f5c0aadae4940f644e98c
description: Metrics insights give you a quick snapshot of the data you care about in Tableau Next. Every metric includes insights that Tableau Next automatically detects.
products:
  - Tableau Next
release: "264"
---
# Metric Insights in Tableau Next

Metrics insights give you a quick snapshot of the data you care about in Tableau Next. Every metric includes insights that Tableau Next automatically detects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Tableau Next detects unusual change, trends, drivers and contributors, and outliers for metrics. It proactively flags and describes insights using natural language.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Metrics are created and defined based on a semantic model. For information on how metrics are created, see [About Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&language=en_US).

Metrics insights are available in:

- Tableau Next home page metric cards, metric details pages, and dashboard view pages
- Slack as previews (when enabled)
- Salesforce apps through embedded Tableau Next dashboards

Metrics that you follow are displayed in the Tableau Next home page as metric cards.

![Example of a followed metric card in Tableau Next.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_metric_card.png)

You can open a metric card and explore it in more detail in a metric page.

![Example of a metric open in a metric details page. A line chart is shown with a blue shaded band. The shaded area represents the expected range. The text below the chart includes insights discovered for this metric.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_metric_expectedrange.png)

A metric card and the metrics page in Tableau Next includes insights with the following information.

- The current, aggregated metric value for a given time period.
- The goal status, if a goal has been created.
- The amount of change from the prior period.
- A sparkline chart that shows how the metric has trended and if the value of the metric is unusual compared to the expected range for the time period. The expected range is based on patterns in historical data for the metric and is displayed as a blue shaded band in the chart.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note
    
    The expected range is based on a model that studies how a metric normally behaves based on historical performance. It uses a 95% confidence interval meaning: if the metric performs normally, it's expected to land within a certain range 95 times out of 100. When it falls outside that range, it's flagged it as unusual or unexpected.
    
    **What is the forecast?** The forecast is the system's best estimate of where your metric is headed, based on your own historical patterns. It learns from your past performance—including which days of the week, weeks of the month, and months of the quarter tend to be higher or lower—and projects that forward.
    
    **What does the shaded range mean?** The forecast comes with a range, not just a single number. That range represents the reasonable spread of outcomes based on how consistent your historical data has been. A narrower range means the system sees a clear, repeatable pattern in your data. A wider range means there's more variability—not that the forecast is wrong, just that outcomes are less predictable given your history.
- Filters applied as part of the metric definition.
- Adjustable filters for business users to customize their view of the metric
- Breakdowns for a metric show how different values in a metric are contributing to the total value, considering currently applied filters. You can click different dimensions to explore more breakdowns. Includes insights for top contributors and biggest decreases.
    
    ![Example of insights and breakdowns available for a metric.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_metric_insight_breakdown.png)

Tableau Next metrics are automatically generated from the analysis of the measures and dimensions referenced by the metric definition and data context. Each insight detected for a metric is deterministic and grounded in truth based on the metric.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note When Tableau Agent and Data Analysis are turned on in Tableau Next, you can explore metric details and dashboards through natural conversation in the Agentforce panel. For more information, see [About Conversational Analytics for Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&language=en_US&type=5).