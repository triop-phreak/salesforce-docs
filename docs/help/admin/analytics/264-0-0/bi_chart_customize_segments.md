---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb7a1f407f51c7294bdf554a69d5583c775580771c08a68c3d1907d89e5e0883
title: Customize Chart Segments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_customize_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_customize_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 266c90475636276fba901708c52991e20307232c05f8627d8b48bd6bdbf20be0
description: Use segment gaps and borders to increase visual separation between adjacent chart segments.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Customize Chart Segments

Use segment gaps and borders to increase visual separation between adjacent chart segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. In the dashboard or lens, click the chart whose segments you want to format.
2. Select **Show Segment Gap** to add spacing between adjacent segments, and then select a gap size of 1, 2, 4, or 8.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Gap sizes above 8 can distort the chart layout and obscure smaller segments, so select a value up to 8. The default gap size is 2.
3. Select **Show Segment Border** to add a colored border around each segment, and then use the color picker to choose the border color.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note For charts with thin segments, avoid dark border colors, because they can visually obscure smaller segments. The color picker defaults to white.

![Configure segment gap and select border color](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_chart_segment_gap_border_option_panel.png)

Use **Show Segment Gap** and **Show Segment Border** independently or together, depending on the visual separation your chart needs.