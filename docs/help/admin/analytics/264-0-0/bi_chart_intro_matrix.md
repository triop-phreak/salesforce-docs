---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5908e8bd5b6bd5f8771f609319ce38e5daf6fe574de434c0578fcda43cc40d
title: Matrix Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b060f49d9506eb9bcd42c59017a94620b1b4332a3b61bb15b98360046a3412a
description: Use matrix charts to create a table that represents measures visually, allowing you to quickly spot extreme values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Matrix Charts

Use matrix charts to create a table that represents measures visually, allowing you to quickly spot extreme values.

For example, you can show which product families are generating the most opportunities.

![CRM Analytics charts matrix chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_matrix.png)

## Create a Matrix Chart

Use a matrix chart to compare one or two measures across two dimensions.

For example, use a matrix chart to compare the number of opportunities by sales rep and pipeline stage.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Matrix** chart type.
2. In the X-Axis field, add a dimension to analyze the measure by. For example, select **Stage**.
3. In the Y-Axis field, add another dimension. For example, select **Opportunity Owner**.
4. In the Bubble Size field, add the measure that you want to analyze across both dimensions. For example, select average opportunity amount.
5. In the Bubble Color field, add another measure that you want to analyze across both dimensions. For example, select **Count of Rows** to look at the number of opportunities.
    
    By default, the matrix shows a color gradient based on two colors.
    
    ![Analytics matrix chart with color gradient](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_matrix_bubble_color_gradient.png)
6. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel. For example, change the two colors under the Conditional Formatting section.