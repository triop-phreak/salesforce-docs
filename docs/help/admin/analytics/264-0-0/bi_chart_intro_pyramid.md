---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1870b22560c592a6923475dae2ee8878d57bfd82d5a9398b5d0e91cfb87fbc76
title: Pyramid Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_pyramid.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_pyramid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 722e5ed68396823aa794643e3649804b073d41d2c1577a2a16894c7cf535e858
description: Use a pyramid chart to visually highlight relative sizes of stacked dimension values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Pyramid Charts

Use a pyramid chart to visually highlight relative sizes of stacked dimension values.

## Create a Pyramid Chart

A pyramid chart is a good choice for presenting related measures for one particular dimension, such as number of accounts and account values in a particular category.

For example, you're interested in looking at the overall value and number of accounts in countries where your company does business. A bar chart can show that data in order, but it's not necessarily a compelling or easy-to-read visualization. Changing it to a pyramid chart improves both overall appearance and readability.

![bar chart with one dimension and two measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/chart_bar_2_measures.png)

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Pyramid** chart type.
2. In the Left Axis field, add the measure to include on the left side of the pyramid. For example, select **Count of Rows**.
3. In the Right Axis field, add the second measure. For example, select **Sum of Amount**.
4. In the Bars field, add a dimension to analyze the measures by, like Billing Country.
5. To sort the results by a measure, select the down arrow next to the measure and select the sort order.
    
    ![pyramid chart with center axis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/chart_pyramid_center_axis.png)
6. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    For example, specify whether to show measure axes and titles.
    
    ![pyramid chart properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_pyramid_chart_properties.png)