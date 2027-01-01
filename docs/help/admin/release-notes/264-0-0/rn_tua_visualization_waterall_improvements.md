---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf89cc74f94a6b11825c1dba176d9b1497a87249110c43801989dc80449bf83
title: Create Waterfall Charts in Tableau Next More Easily
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_visualization_waterall_improvements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_waterall_improvements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73eb20a264d9c893bb9930c64f20b788030184e80474fc44ce5c72dd62aedb2d
description: Use the new Waterfall thumbnail in the Show Me pane to help you identify the fields required to create a waterfall chart. You also no longer need to manually create additional fields to visualize the cascading effect that shows how values increase or decrease across stages. For example, assess amounts across opportunity stages in a waterfall chart to see how each stage contributes to the total and identify where to focus your efforts.
products:
  - Cross Cloud
release: "264"
---
# Create Waterfall Charts in Tableau Next More Easily

Use the new Waterfall thumbnail in the Show Me pane to help you identify the fields required to create a waterfall chart. You also no longer need to manually create additional fields to visualize the cascading effect that shows how values increase or decrease across stages. For example, assess amounts across opportunity stages in a waterfall chart to see how each stage contributes to the total and identify where to focus your efforts.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Click the ![waterfall chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_viz_waterfall_icon.png) thumbnail in the Show Me pane. From the Data pane, drag **Stage** to **Columns** and **Amount** to both **Rows** and **Range**. To arrange the stages chronologically, use an order field, such as **Stage Order**. From the **Stage** field’s context menu on Columns, click **Sort**. Select **Stage Order** as the field, **Minimum** as the aggregation, and **Ascending** as the sort order. Optionally, to distinguish each opportunity stage by color, drag **Stage** to **Color**.

![Waterfall chart of cumulative opportunity amounts from Prospecting to Closed Won, with stages distinguished by color](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_viz_waterfall_chart.png)