---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40afcc5aebfcedca43a62fc8cfb22c2a177ca18f6f4f18f77810207326f59448
title: Heat Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_heatmap.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_heatmap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc6bb16970da862337566df46e3a5239b8b1a6300b98fe2e62a9de87b2b4a79c
description: Use a heatmap to visually enhance high- and low-value data when there's a single measure and multiple dimensions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Heat Maps

Use a heatmap to visually enhance high- and low-value data when there's a single measure and multiple dimensions.

## Create a Heat Map Chart

Use a heat map chart to analyze the distribution of data to find if there are concentrations in particular segments.

For example, use a heat map to determine which functional areas and quarters have the most support cases.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Heat Map** chart type.
2. In the X-Axis field, add a dimension to analyze the measure by. For example, add the Created Date dimension and choose **Year-Quarter**.
3. In the Y-Axis field, add another dimension. For example, select **Billing State/Province**.
4. In the Color field, add the measure that you want to analyze across both dimensions. For example, select **Avg** | **Amount** to look at the average opportunity amount.
    
    By default, the heat map shows a color gradient based on two colors.
    
    ![Analytics heatmap chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_heatmap.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_tip.png)
    
    Tip When it’s hard to tell the difference between gradients, use bins.
5. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, to categorize values in high, medium, and low bins, select **Bins** under the Conditional Formatting section, and set them up based on thresholds.
    
    ![Analytics heat map chart bin definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_heatmap_bins.png)