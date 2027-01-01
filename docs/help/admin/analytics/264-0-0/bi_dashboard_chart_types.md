---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f91c13d79775cc6bd631969fe2ca2565aed4b3781deddb0d842ac40e940e8db7
title: Choose the Right Chart for Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_chart_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_chart_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e1d3ead71181d174dd0c6c359348347ee3535f2b61c7d0d549b71d569fa4fdf
description: First decide what insight matters most, then choose a chart type that delivers it.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Choose the Right Chart for Your Data

First decide what insight matters most, then choose a chart type that delivers it.

In general, use bar charts for values and line charts for trends unless you have a specific reason to do otherwise.

## Match the chart to the insight

- To compare values, use a bar or column chart.
- To show a trend over time, use a line chart.
- To show composition, use a stacked bar chart, or a donut chart with no more than five slices. To compare parts across groups, use a stacked bar chart rather than multiple donut charts.
- To show distribution or relationships, use a scatter plot, heat map, or bubble chart.
- To support lookup, use a table.

![Example CRM Analytics dashboard using KPI number tiles, a funnel chart, a line chart, a stacked bar chart, and a table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_chart_types.png)

## Follow chart-specific guidelines

- Start the y-axis of a column or bar chart at zero so that you don't misrepresent values.
- Use a single color for bars, and use a lighter or darker shade to highlight one data point.
- Limit a line chart to three lines, and scale the axis so that the lines fill about two-thirds of the chart.
- Order data consistently, such as ascending, descending, or alphabetically.
- If a chart needs a long title or caption to make sense, reconsider whether it's the right chart.