---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 912050a29a794404854c744d5818327f1ef5d2434e4bb7bedaa2a1b5c41071a5
title: Keep or Exclude Data Directly in Tableau Next Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_viz_include_exclude.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_viz_include_exclude.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 917a03ed9321cf869cb1e47b67aaf6121493679dc197d41842f079f1119493e7
description: Analyze data more efficiently by keeping or excluding selected marks in a visualization, automatically creating filters based on your selections. As you iterate on your analysis, adjust the generated filter criteria in the Filters pane to continue narrowing or expanding your view. Save the visualization with the filtered data and filters you created for future analysis.
products:
  - Cross Cloud
release: "262"
---
# Keep or Exclude Data Directly in Tableau Next Visualizations

Analyze data more efficiently by keeping or excluding selected marks in a visualization, automatically creating filters based on your selections. As you iterate on your analysis, adjust the generated filter criteria in the Filters pane to continue narrowing or expanding your view. Save the visualization with the filtered data and filters you created for future analysis.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, in a bar chart that shows profit by sub-category and customer segment, exclude dominant contributors to focus on lower-performing areas of the business. Continue refining the generated filters in the Filters pane to narrow your analysis.

**How:** To keep or exclude selected marks, drag across one or more marks in a visualization and choose **Keep** or **Exclude**. To select multiple non-adjacent marks, hold Ctrl (Windows) or Command (Mac) while dragging. To modify the filters further, use the Filters pane.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Keep and exclude filters are available only in authoring mode and aren't supported in Preview mode.

![Applying multiple filters in Tableau Next visualizations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tuaviz_multiplefilters.png)