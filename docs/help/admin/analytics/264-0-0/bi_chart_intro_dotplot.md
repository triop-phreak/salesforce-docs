---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719072ea81e5f38d13b4b9f782b1c1429bafc98bad3d2a20e2ef8edcf15eccff
title: Dot Plot Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_dotplot.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_dotplot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd7012d8a48ed255abd86fc1cf66f9d2446f91c8437d4bfa2ba2eeed5cc67b35
description: Horizontal and vertical dot plots use the size and coloring of bubbles to display multiple dimensions and measures. Use dot plots to visualize related data to compare performance or locate unusual values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Dot Plot Charts

Horizontal and vertical dot plots use the size and coloring of bubbles to display multiple dimensions and measures. Use dot plots to visualize related data to compare performance or locate unusual values.

## Create a Horizontal Dot Plot

Create a horizontal dot plot chart to analyze one or two measures across one or more dimensions.

For example, you can create a horizontal dot plot that shows the number of opportunities for each account owner and record type.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Horizontal Dot Plot** chart type.
2. In the X-Axis field, add the measure that you want to analyze. For example, select count of rows.
3. In the Y-Axis field, add at least one dimension that you want to analyze the measure by. For example, select **Account Owner**.
4. In the Bubble Size field, add the measure that determines the bubble size, such as sum of amount.
5. In the Bubbles field, add dimension that determines the different types of bubbles to show. For example, select **Account Type** to show bubbles for each record type.
    
    ![Analytics horizontal dot plot chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_horizontal_dot_plot.png)
6. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.