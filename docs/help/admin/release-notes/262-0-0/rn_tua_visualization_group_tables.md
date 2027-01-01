---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f68a6c9a5d6f77372418c767f77a338c5ebe3569c870a95157cc8fd306ebb57
title: Group Table Rows to Organize and Summarize Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_visualization_group_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_group_tables.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b2717b573073fec4037e9025979ae16cf5690421d19c67467454f1e85df923f
description: In Tableau Next table layout, categorize large datasets into logical groups to quickly review subtotals and totals in the collapsed view. Drill into the underlying details as needed in the expanded view. Group by calculated fields and apply conditional formatting to highlight data segments that require attention. Preserve your row groups when you switch to other layouts, making it easy to continue exploring the same data in different visualizations.
products:
  - Cross Cloud
release: "262"
---
# Group Table Rows to Organize and Summarize Data

In Tableau Next table layout, categorize large datasets into logical groups to quickly review subtotals and totals in the collapsed view. Drill into the underlying details as needed in the expanded view. Group by calculated fields and apply conditional formatting to highlight data segments that require attention. Preserve your row groups when you switch to other layouts, making it easy to continue exploring the same data in different visualizations.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, in table layout, group sales data by product category to compare sales totals and subtotals. Group each category into performance segments using a calculated field based on profit ratio. Apply conditional formatting to highlight underperforming segments easily. Expand segments to investigate the underlying sub-categories.

**How:** To group rows, drag a dimension or calculated field to the **Groups** shelf. From the Totals menu, select options to show totals and subtotals. To apply conditional formatting, drag the same field to **Color**.

![Grouped table with subtotals and totals in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_viz_table_groups_totals.png)