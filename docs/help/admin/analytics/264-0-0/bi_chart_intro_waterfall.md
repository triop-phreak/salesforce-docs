---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb691c557891222173b21027be636de411947dcd6b80a2cdfe83e35ca54617e0
title: Waterfall Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_waterfall.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_waterfall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b996657d43939fb48679570378bc90fad418f172198e7b0ffe6fdfda4bc7af56
description: Use a waterfall chart to show the cumulative effect of sequentially introduced positive or negative values with breakdowns of value totals. Also known as "flying bricks" or "Mario" charts. To include breakdowns of value totals, use a stacked waterfall chart.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Waterfall Charts

Use a waterfall chart to show the cumulative effect of sequentially introduced positive or negative values with breakdowns of value totals. Also known as "flying bricks" or "Mario" charts. To include breakdowns of value totals, use a stacked waterfall chart.

## Create a Waterfall Chart

Use a waterfall chart to analyze the smaller segments that comprise a total value.

For example, use this chart to determine the relative contribution each stage adds to the total open opportunity amount,

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Waterfall** chart type.
2. In the X-Axis field, add the dimension to analyze the measures by. For example, select **Stage**.
3. In the Y-Axis field, add the measure, such as the sum of amount.
    
    ![Analytics waterfall chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_waterfall.png)
4. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, set the label for the total column.
    
    ![Analytics combo chart showing pipeline by industry](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_waterfall_chart_properties.png)