---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f56fc44657f1c520cbb71022224aa94d6048097e8da32176eac95fd8cd0de9f
title: Parallel Coordinates Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_parallelcoords.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_parallelcoords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291064670a7f9f8f70af9c8e4a841418478ee35aba0bda8a0f27580ca37a4491
description: Use a parallel coordinates chart when you have multiple measures and a single grouping. Parallel coordinate charts are useful for displaying how data elements in a grouping stack up against each other.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Parallel Coordinates Charts

Use a parallel coordinates chart when you have multiple measures and a single grouping. Parallel coordinate charts are useful for displaying how data elements in a grouping stack up against each other.

## Create a Parallel Coordinates Chart

If you're trying to spot outliers or patterns based on related metric factors, parallel coordinates charts can help tease them out.

For example, you have product pricing data but you aren't sure why some higher-volume products are more profitable than others.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Parallel Coordinates** chart type.
2. In the Node Measures field, add the measures you're interested in.
    
    To compare product pricing, add average unit cost, discount, shipping cost, and profit.
3. In the Lines field, add the dimension that you’d like to group the data by. Each group gets its own line. For example, select **Product Name**.
    
    The parallel coordinates chart shows that higher discounts aren't adding up to higher profits.
    
    ![Analytics parallel coordinates chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_parallel_coords_prod_profit.png)
4. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel. For example, indicate whether to show every measure title in the chart.