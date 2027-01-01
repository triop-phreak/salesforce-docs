---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 920e979b6d9c46ed46c2a41f6ef4eae16748ec2816a3fe68239301fe8c79e2ca
title: Reveal Recurring Trends in Radial Line Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_visualization_radial_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_radial_line.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6c77a88a00ba699f8d9113342f08c880b1f03039a571f33f35388a52561c5d3
description: Visualize a measure over a repeating sequence to spot cyclical and seasonal patterns in a Tableau Next radial line chart. Compare multiple groups across the same cycle, such as months of the year, to identify where peaks, dips, and patterns align or differ. Because the beginning and end of the sequence appear next to each other, you can easily see whether trends continue seamlessly or change abruptly across the cycle boundary.
products:
  - Cross Cloud
release: "262"
---
# Reveal Recurring Trends in Radial Line Charts

Visualize a measure over a repeating sequence to spot cyclical and seasonal patterns in a Tableau Next radial line chart. Compare multiple groups across the same cycle, such as months of the year, to identify where peaks, dips, and patterns align or differ. Because the beginning and end of the sequence appear next to each other, you can easily see whether trends continue seamlessly or change abruptly across the cycle boundary.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, compare monthly sales across product categories to identify seasonal trends. And quickly spot where sales trends follow similar patterns or diverge throughout the year.

**How:** To create a radial line chart, click the ![radar chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_radial_line_thumbnail.png) thumbnail in the Show Me pane. From the Data pane, drag a date field, such as **Month** to **Slices**. Drag the measure that you want to visualize to **Rings**. Optionally to compare multiple groups, drag a dimension, such as **Product Category** to **Color**.

![Radial line chart tracking monthly sales across product categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_viz_radial_line_chart.png)