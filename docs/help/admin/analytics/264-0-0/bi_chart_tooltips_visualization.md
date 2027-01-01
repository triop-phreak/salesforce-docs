---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a356339ff1e41b9748e12046850d1ed30e48a43369f5c1aa5b066f57484f7b8d
title: Highlight Focus in Custom Tooltips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_tooltips_visualization.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_tooltips_visualization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183200157f5ece2a2677b534d915913bbcdc5bd4ef08732912e2cc075fb31888
description: When using custom tooltips that incorporate charts, it can be difficult to identify which element has focus. Implementing a clear visual indicator for focus within these chart-inclusive tooltips is essential to improve user experience, ensure accessibility, and facilitate seamless data exploration.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Highlight Focus in Custom Tooltips

When using custom tooltips that incorporate charts, it can be difficult to identify which element has focus. Implementing a clear visual indicator for focus within these chart-inclusive tooltips is essential to improve user experience, ensure accessibility, and facilitate seamless data exploration.

1. Adjust Tooltip Theme
    
    1. Edit the dashboard with the custom tooltip.
    2. Open Dashboard Properties.
    3. Click the **Theme** tab and select **Tooltip Style**.
    4. Customize the color settings to add visibility to the tooltip header.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Tooltip style changes are applied globally, affecting all tooltips across the dashboard.
2. Update Tooltip Visualization Color
    1. Open Dashboard Properties.
    2. Click the **Layout** tab and expand Unused Widgets.
    3. Select the tooltip visualization widget and add it to the dashboard.
    4. Open the **Widget** tab and select **Theme**.
    5. Select a theme to add visibility to the chart in the visualization.
3. Refine Tooltip Presentation
    1. Add a page to the dashboard.
    2. Move the tooltip visualization widget to the new page.
    3. Hide the page with the tooltip visualization widget.
    4. Save the dashboard.