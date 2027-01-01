---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6dc6f97ae810872f539a33e22338d040bb7f43588000f76d419a3247f216204
title: Draw More Granular Comparisons with Reference Lines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_visualization_refline_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_refline_enhanced.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d627618f2be811870749a516e97fc74347cbb06755cd07eea7708e091facaac
description: To compare performance across segments more effectively, add reference lines at the pane or cell level in your Tableau Next visualization. To align benchmarks with the time periods in your analysis, create reference lines from date part fields such as month, quarter, and year. Previously, you could apply reference lines only at the table level and create date-based reference lines only from date values.
products:
  - Cross Cloud
release: "262"
---
# Draw More Granular Comparisons with Reference Lines

To compare performance across segments more effectively, add reference lines at the pane or cell level in your Tableau Next visualization. To align benchmarks with the time periods in your analysis, create reference lines from date part fields such as month, quarter, and year. Previously, you could apply reference lines only at the table level and create date-based reference lines only from date values.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, in a visualization that shows profit ratio by quarter and customer segment, add pane-level reference lines to compare each segment against the average profit ratio for the quarter. Add cell-level reference lines to identify the segment with the highest profit ratio in each quarter.

**How:** To add profit ratio as a reference line, drag the measure field onto Line. To choose where to apply the reference line and customize other settings, click **Line**.

![Reference line settings in Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_viz_referenceline_popover.png)

![Reference lines applied at the pane and cell level in a Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_viz_referenceline_paneandcell.png)