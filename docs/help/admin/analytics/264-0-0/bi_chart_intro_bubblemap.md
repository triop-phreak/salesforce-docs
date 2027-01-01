---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45cb9e3d5793aff3a1bd4829485d7732ee326ab520727207208686b5a4516517
title: Bubble Map Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_bubblemap.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_bubblemap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f88a61e1128733431e306c37fb41aef158a53dd8cadd676c51a84e1f1976d38a
description: Use a bubble map chart to visually indicate measure values in specified geographical areas.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Bubble Map Charts

Use a bubble map chart to visually indicate measure values in specified geographical areas.

## Create a Bubble Map Chart

CRM Analytics bubble-map charts use the same maps available to map charts, giving you another choice representing measure values on the map.

For example, you can use bubbles instead of color saturation alone to indicate the number of opportunities in the pipeline for each state in the United States.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Bubble Map** chart type.
2. Click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and choose the type of map in the Map Type field. For example, to analyze measures by state, choose **US States**.
    
    ![CRM Analytics charts map type menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_bubble_usa_pipeline.png)
3. In the Locations field, add the dataset field that contains the locations. For example, select **Billing State/Province** if the map type is US States.
4. In the Bubble Size field, add the measure that determines the bubble size.
5. In the Bubble Color field, add the measure that determines the bubble color.
6. Set the chart properties in the Formatting panel to make other adjustments, such as entering the chart title.
    
    ![CRM Analytics bubble map chart showing pipeline by state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_bubble_map.png)