---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0af4e3ff57cbe9c575b0831318491881f3d89d3ae3a47da65c64a909cc24902
title: Add Multiple Reference Lines to Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_reference_lines_multiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_reference_lines_multiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61fd74551d73b4d5ce63abdaeb803316350bacdc3ce9ceac15841d16a302f32d
description: You can use any number of static or dynamic reference lines to mark up a chart, such as when you indicate points of reference on a timeline before and after a predictive line. Dynamic reference lines are powered by existing queries in the dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Multiple Reference Lines to Charts

You can use any number of static or dynamic reference lines to mark up a chart, such as when you indicate points of reference on a timeline before and after a predictive line. Dynamic reference lines are powered by existing queries in the dashboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Dynamic reference lines don't appear while exploring a chart when the dashboard is in Edit mode. However, reference lines with static values are visible in Edit mode.

![Analytics timeline chart with a predictive line and multiple reference lines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_timeline_multiple_reflines.png)

1. Tap **+Reference Line** in the X-Axis or Y-Axis section of the chart widget panel.
2. Add either a static or dynamic value for the reference line.
    1. To add a static value, type a numeric value in the **Value** field.
    2. To add a dynamic value, tap ![Button for setting line and label dynamic reference lines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/rn_bi_dynamic_ref_line.png).
        
        ![Chart widget panel with callouts for how to add a dynamic or static reference line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_ref_line_value.png)
    3. Select a source query.
    4. Select a reference line value based on the query.
    5. Select an interaction type.
        
        To learn more about interaction types, see [Result Interaction](https://review-app-sdanalcrm-pr-128.herokuapp.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dbjson-bindings.html#results-interaction) and [Selection Interaction](https://review-app-sdanalcrm-pr-128.herokuapp.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dbjson-bindings.html#selection-interaction).
    6. Tap **Apply** to add the value to your reference line.
3. Add either a static or dynamic label for the reference line.
    1. To add a static label, type custom text in the **Label** field.
    2. To add a dynamic label, tap ![Button for setting line and label dynamic reference lines](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/rn_bi_dynamic_ref_line.png).
        
        ![Chart widget panel with callouts for how to add a dynamic or static reference line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_ref_line_label.png)
    3. Select a source query.
    4. Use the query fields and custom text to create your label.
    5. Select an interaction type.
        
        To learn more about interaction types, see [Result Interaction](https://review-app-sdanalcrm-pr-128.herokuapp.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dbjson-bindings.html#results-interaction) and [Selection Interaction](https://review-app-sdanalcrm-pr-128.herokuapp.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dbjson-bindings.html#selection-interaction).
    6. Tap **Apply** to add the value to your reference line.
4. Select a default or custom color.