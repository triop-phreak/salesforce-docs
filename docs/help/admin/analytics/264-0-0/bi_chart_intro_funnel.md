---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d3736c3c645422b54ccf0a28e444ef7186848f1d7ebaa38dcb92cb25604cd42
title: Funnel Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_intro_funnel.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_intro_funnel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b7ad627127e1aabbb56febf04d6d85fd2f4ec16e598f59c97897b5240cb5629
description: Use a funnel chart to visualize sequential data that can be broken up into stages, such as a sales cycle.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Funnel Charts

Use a funnel chart to visualize sequential data that can be broken up into stages, such as a sales cycle.

## Create a Funnel Chart

Use a funnel chart to compare a measure throughout a process.

For example, you can use this chart to compare the opportunity amounts through different pipeline stages.

1. In the lens, click ![Chart Mode button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_mode_button.png) and then select the **Funnel** chart type.
2. In the Segment Size field, add the measure that determines the size of each segment. For example, select the measure that shows the total opportunity amount.
3. In the Segments field, add the dimension to group the data by. For example, select **Stage**.
    
    ![Analytics funnel chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_funnel.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note This funnel chart also has a filter that includes only open pipeline.
4. To change the chart display, click ![Formatting button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_formatting.png) and set the chart properties in the Formatting panel.
    
    ![Analytics funnel chart properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_funnel_chart_properties.png)