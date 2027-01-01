---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc4db1b5b7896ed0cc68396326125e95488ec09bdbdd23bcb17112a06bdaa328
title: Gauge Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_gauge.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_gauge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58860e3fc4f48325b16132e8ecec0011eb065c420c6242f741384ceeac86a1ef
description: Use gauge charts to track progress along a single measure, such as how much revenue has been realized versus the target.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Gauge Charts

Use gauge charts to track progress along a single measure, such as how much revenue has been realized versus the target.

## Create a Gauge Chart

If you've set goals for, as an example, average value for each account manager, gauge charts are a good choice for showing how close you are to that goal.

You've got a dataset with account information. Now you want to present it in a chart that shows how close each account is in reaching the associated goal. Each gauge chart can display one value per account manager, and highlight value ranges.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Polar Gauge** (round) chart type.
    
    A gauge (angular) and flat gauge (linear) are also available.
2. In the Value field, add the measure that you want to analyze, like average opportunity amount.
3. To compare the measure across every member of a category, like every account owner, add the dimension in the Trellis field.
    
    A separate gauge appears for each value of the selected dimension.
4. To rank the performance based on the measure, sort the measure in ascending or descending order. Default sort order is alphabetical order.
    
    ![Sort measures in a gauge chart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_gauge_sortMeasure.png)
5. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, set the Trellis Type field to **Wrap** so the chart can be viewed all at once, without having to scroll. Also, set the bins in Conditional Formatting to create band colors. The band makes it easy to see how close managers are to hitting their goal. The band color makes it easy to spot which managers are performing well and which can use some help.
    
    ![Polar gauge chart with trellis and breakpoint properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/chart_gauge_breaks.png)
    
    The breakpoints set the range values where the color bands transition. In this example, the maximum (goal) specified in the Range Values section of the widget properties is $2 million. If account managers hit at least $1.4 million, they’re in the green . If they hit between $1.2 and $1.4 million, they’re in the yellow. Otherwise, they’re in the red.