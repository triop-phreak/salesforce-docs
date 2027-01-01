---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8039356325896f5a7668dec8ed138684683b8e079547e9aebc29190d5989c63c
title: Compare Results for Different Groups with Trellis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_chart_reference_trellis.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_chart_reference_trellis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68853a8687fe044e4194910d332e61aaa2f3a652a77feeaccedfae0ab150b85e
description: Enable trellis on a chart to display a separate chart for each group. Because the charts in a trellis have the same scale, you can quickly compare results across all groups.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Compare Results for Different Groups with Trellis

Enable trellis on a chart to display a separate chart for each group. Because the charts in a trellis have the same scale, you can quickly compare results across all groups.

Regular map charts, for example, can display one grouping. This map of the United States shows a sum grouped by state.

![map chart with one grouping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_notrellis_map.png)

In trellis view, more groupings can be added. This trellis of maps of the United States shows a sum grouped by billing state _and_ by product.

![map chart with two groupings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_trellis_map.png)

Trellis view can also be used to visualize values that may otherwise be difficult to see in a chart. For example, some of the values shown by this stacked bar chart are difficult to pick out.

![stacked bar chart with one bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_notrellis_stackbar.png)

By using trellis view, you can separate the values so that smaller values can be picked out more easily.

![stacked bar chart with one bar in trellis view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_trellis_stackbar.png)

In any trellis view except for Wrap, you can remove the grid lines.

![removing gridlines from trellised chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_trellis_gridlines.png)

You can also move the labels to the other side of the chart.

![flipping the position of labels on a trellised chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_trellis_fliplabels.png)

Visualizing a large number of charts in a trellis can create a view that is difficult to read.

![Analytics bar charts in a trellis view that is hard to read](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_trellis_mess.png)

Adjust the matrix type and the size ratio to create a trellised chart that is easier to view and understand.

![Analytics bar charts in a trellis view that's been adjusted to be easy to read](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_trellis_sized_view.png)