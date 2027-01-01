---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 121f8b6a85dad23973d138900b3b9c35ed1172c875eec254686f7587e0a047f2
title: Improve Chart Readability with Segment Gap and Border Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_analytics_segment_border_gap.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_segment_border_gap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7770b474f827771a2ded7e666fc497279941ae3b46789e91da36ba0b29e0f93d
description: Use segment gaps and borders for improved readability on charts that rely on color differences. For example, slices in a pie chart or stacked sections in a column can be difficult to read, especially in high-density charts. These chart enhancements add visual separation between adjacent segments to improve readability. Supported chart types include Bar, Column, Stacked Bar, Stacked Column, Funnel, and Pie. These options aren’t on by default, so your existing charts remain unchanged.
products:
  - Cross Cloud
release: "264"
---
# Improve Chart Readability with Segment Gap and Border Controls

Use segment gaps and borders for improved readability on charts that rely on color differences. For example, slices in a pie chart or stacked sections in a column can be difficult to read, especially in high-density charts. These chart enhancements add visual separation between adjacent segments to improve readability. Supported chart types include Bar, Column, Stacked Bar, Stacked Column, Funnel, and Pie. These options aren’t on by default, so your existing charts remain unchanged.

**Where:** This change applies to CRM Analytics in Lightning Experience. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

**Why:** Segment gaps and borders matter most when your users view or print charts in high-contrast or grayscale display modes, where color differences can disappear entirely. Both options also help your charts meet Web Content Accessibility Guidelines (WCAG) 2.1 non-text contrast requirements and the Use of Color guideline (1.4.1), so your dashboards stay accessible and inclusive for all users.

**How:** Open the **Formatting** options for your chart type and turn on **Show Segment Gap** (1) or **Show Segment Border** (2) as needed. For **Show Segment Gap**, select a gap size of 1, 2, 4, or 8. For **Show Segment Border**, use the color picker to set the border color (white is default). Both options are also available in the Formatter in Explorer mode.

![Use Segment Borders and Gaps to improve chart readability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_bi_analytics_segment_gap_border_options.png)