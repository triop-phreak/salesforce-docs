---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 672c7e3b652fc2739bc7af8631182005f47084b8d987cad5165f6b92e3664c9b
title: Analyze Activities Across Time with Gantt Chart Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_analytics_gantt_chart_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_gantt_chart_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac09d3de2222929659ca6e1dd4f599e5fd62e887747cfddce153ccd81e01f2ab
description: Add Gantt charts to CRM Analytics lenses and dashboards to track activity schedules, task durations, and overlaps. Gantt charts integrate with standard dashboard interactions like filtering and faceting, so you can analyze timelines alongside other visualizations. For dense timelines, use dimension separators and vertical grid lines for a cleaner view.
products:
  - Cross Cloud
release: "264"
---
# Analyze Activities Across Time with Gantt Chart Visualizations

Add Gantt charts to CRM Analytics lenses and dashboards to track activity schedules, task durations, and overlaps. Gantt charts integrate with standard dashboard interactions like filtering and faceting, so you can analyze timelines alongside other visualizations. For dense timelines, use dimension separators and vertical grid lines for a cleaner view.

**Where:** This change applies to CRM Analytics in Lightning Experience. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** Open a lens or dashboard and select **Gantt** from Charts. In the column-map panel, assign fields with matching date formats to Start Date (1) and End Date (2), and select a category (3). Customize your view in the properties panel. Select **Dimension Separator** (Y-Axis) (4) to draw clear lines between category rows for easier scanning, or select **Show Vertical Grid Lines** (X-Axis) (5) to add date markers along the timeline for precise alignment.

![Add Gantt Charts in CRM Analytics Dashboards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_analytics_gantt_chart.png)