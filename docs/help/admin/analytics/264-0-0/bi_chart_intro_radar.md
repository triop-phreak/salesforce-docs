---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a170ba9c1d992f0925b1fe83a2b036c932ffb5655438f947f23a00bd3b85e5e8
title: Radar Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_radar.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_radar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc6c6badde6ea2aa7b6e550384cc42f6e019631c2ffb1e6a98eb7a54c458dc61
description: Use radar charts to display a small dataset with one dimension and at least three measure columns.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Radar Charts

Use radar charts to display a small dataset with one dimension and at least three measure columns.

## Create a Radar Chart

A radar chart is useful when you're trying to visually represent a dimension along three or more measure axes that have different scales.

For example, you want to visualize the key metrics for all sales reps (opportunity owners) to determine who has superior performance.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Metrics Radar** chart type.
2. In the Axes field, add at least three measures. For example, add average opportunity amount, total opportunity amount, and count of rows.
3. In the Polygons field, add the dimension to analyze the measures by. For example, select **Account Type**.
4. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, show all measures in the tooltip when you hover over a data point.
    
    ![Analytics pyramid chart properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_metrics_radar_chart_properties.png)
5. To view a specific grouping, click it in the legend.
    
    ![Analytics charts radar with a single product segment selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_radar_segment.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)

Tip Use a metrics radar chart instead of a stacked bar chart when the measures are similar across groupings. Although stacked bar charts can analyze multiple measures, they don’t provide enough contrast when comparing values with subtle differences. For example, it’s difficult to determine which customer segment has the highest average discount in this stacked bar chart.

![Analytics charts stacked bar showing product segments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_hbar_segments.png)