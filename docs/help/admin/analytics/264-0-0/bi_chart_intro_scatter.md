---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb196ec0240037bbe050cf5a1bd8240ad6ea70ccae6b48ae6f7dbaddccdc762c
title: Scatter Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_scatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_scatter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a80ee12a8aa35fcd1bdaeedd4dac5c9d516f33b2744d4f1d3401a659e41e77
description: Use a scatter chart to visualize correlation between two groups of data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Scatter Charts

Use a scatter chart to visualize correlation between two groups of data.

## Create a Scatter Plot Chart

Use a scatter chart to see the correlation between two measures across a single dimension.

For example, use this chart to analyze the correlation between total opportunity amount and number of opportunities for product families.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Scatter Plot** chart type.
2. In the X-Axis field, add the first measure. For example, select the count of rows.
3. In the Y-Axis field, add the second measure, such as sum of amount.
4. In the Bubble Size field, add a third measure that determines the bubble size. For instance, add average amount.
5. In the Bubble field, add the dimension that determines the bubbles that appear in the chart. For example, select **Product Family** to create a bubble for each family.
    
    ![Analytics scatter plot chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_scatter_plot.png)
6. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    ![Analytics scatter plot chart properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_scatter_plot_chart_properties.png)