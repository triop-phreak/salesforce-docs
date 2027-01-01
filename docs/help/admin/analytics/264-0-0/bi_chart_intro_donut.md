---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e893dbb8b9f395f866e81d0703f2964f14498130dd745957b9a2f5069abce13
title: Donut Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_donut.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_donut.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf86d615c51647e1077c0a6b4645790f6405171b90d9eb78bda34d5252606bc
description: Use a donut chart when you have a grouping and want to show not only the proportion of a single value for each group member against the total, but also the total amount itself. If you remove the donut's center by selecting 0% from the Center Size menu, this visualization is commonly referred to as a pie chart.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Donut Charts

Use a donut chart when you have a grouping and want to show not only the proportion of a single value for each group member against the total, but also the total amount itself. If you remove the donut's center by selecting **0%** from the **Center Size** menu, this visualization is commonly referred to as a pie chart.

## Create a Donut Chart

Donut charts are useful visualizations when comparing a measure across a few categories, which makes the chart readable.

For example, showing opportunities that cover a limited number of product lines can be visualized effectively using a donut chart.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Donut** chart type.
2. In the Segment Size field, add the measure that determines the size of each segment. For example, select the measure that shows the total opportunity amount.
3. In the Segment By field, add the dimension to group the data by. For example, select **Product Family**.
    
    ![Analytics donut chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_pie_slice_values.png)
4. To highlight slices, click individual them.
    
    The total in the center changes to reflect the total of the selected slices.
    
    ![Analytics donut chart with selected slices](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_pie_center_total.png)
5. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, select **Custom Text** from the Center Value menu, then enter custom text in the Custom Text field.
    
    ![Analytics donut chart with a custom text center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_pie_custom_center.png)