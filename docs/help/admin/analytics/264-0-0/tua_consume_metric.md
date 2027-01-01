---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5085279eb4c21e8f6d3eba2d035655696f5d6561457ccaf086aa2dad782293f
title: Work with Tableau Next Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_consume_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_consume_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45b2c861ba0c9a3956729bd31a6ee2f743bdf0f591b1721074911161a2f6ad30
description: Metrics are business KPIs used to track, compare, and assess performance or business processes over time. In Tableau Next, you can explore metrics, create goals, download, copy, and follow metrics to get insights in your flow of your work. You can also access and share metrics in Tableau Next for Slack.
products:
  - Tableau Next
release: "264"
---
# Work with Tableau Next Metrics

Metrics are business KPIs used to track, compare, and assess performance or business processes over time. In Tableau Next, you can explore metrics, create goals, download, copy, and follow metrics to get insights in your flow of your work. You can also access and share metrics in Tableau Next for Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Explore Metrics and Insights](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_explore_insights.htm&release=264.0.0&type=5)**  
    Every metric includes one or more insights that you can explore to learn more about your data. When more insights have been detected for a metric, you can click suggested questions in the Discover Insights panel to open those insights.
- **[Filter a Metric in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_filter.htm&release=264.0.0&type=5)**  
    By adding filters to a metric in Tableau Next, you’re able to focus on the data that is most important to you.
- **[Use Metric Forecasting in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_forecast.htm&release=264.0.0&type=5)**  
    When you follow a metric, you can see the data that’s most important to you at a glance. And when you turn on forecasting, you can also see the metric’s predicted performance. When forecasting is turned on, Tableau Next uses historical data to anticipate future trends. The forecast extends only as far into the future as Tableau Next can maintain 95% confidence. For example, if there isn’t data for the previous year, Tableau Next won’t provide a forecast for the entire period because it doesn’t have enough historical data to forecast with high accuracy. When forecasting is turned on, the metric’s historic value is a solid line, the forecasted value appears in a dashed line, and the confidence range appears as a shaded band around the line.
- **[Download a Metric Snapshot](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_download.htm&release=264.0.0&type=5)**  
    Download a snapshot image of a metric to a .png file. The snapshot is taken while running the item with your filters and the latest data.
- **[Copy a Tableau Next Metric Image to Your Clipboard](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_copy.htm&release=264.0.0&type=5)**  
    Copy a snapshot image of a metric to your clipboard. From your clipboard, you can then paste the image for quick sharing in presentations, documents, or wherever you need it. The snapshot is taken while running the item with your filters and the latest data.
- **[About Metric Insight Summaries](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_insight_summaries.htm&release=264.0.0&type=5)**  
    Tableau Next displays a summary of the insights related to those metrics. Tableau Next creates the insight summary differently, depending on whether Tableau Agent with conversational analytics is enabled or not. When the agent isn't enabled, insight summaries are created based on the metrics you follow (two or more required). When the agent is enabled, Tableau Next creates insight summaries using Agentforce (no followed metrics needed).
- **[About Following Metrics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_follow_about.htm&release=264.0.0&type=5)**  
    After you follow a metric, the metric appears on the Following page in Tableau Next. While analysts can find Following in the left panel, users with consumer permissions see the Following tab as their home page web experience in the Tableau Next app.
- **[Create Goals and Set Thresholds with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals_about.htm&release=264.0.0&type=5)**  
    With Tableau Next, you can track important metrics and receive updates right where you’re working in Salesforce or in Slack. When you set a goal in Tableau Next, you can also track a metric’s progress toward that goal. And you can set thresholds to add context to your metrics. For example, if you have a metric that tracks sales over time, you can set a goal and turn on forecasting to monitor your progress toward that goal. And you can add labels for ranges such as “at risk,” “healthy,” for more context. Or set thresholds independently of goals, which is particularly valuable for noncumulative metrics. For example, you could set a threshold that indicates that it’s time to investigate when a metric is less than a specified value.
- **[Change the Time Range for Tableau Next Metrics You Follow](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_time_range_about.htm&release=264.0.0&type=5)**  
    You can set a default time range for individual Tableau Next metrics, and you can set a dynamic time range for all metrics that you follow.
- **[Use Proactive Intelligence in Tableau Next to Monitor Data and Take Action](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_about.htm&release=264.0.0&type=5)**  
    Turn hindsight into foresight with proactive intelligence features in Tableau Next.