---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58744967e9461537219d9234b4de1d75bf92ae126e57bc3a480ed2ed27d9e38
title: Add Percent of Total Using Quick Table Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_quick_calc_percent_total.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_quick_calc_percent_total.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e573ae9fbdb11d96bd7f0ac5483737a6e1ec40bdf1ad9b048f6911084ba05f9
description: Compare how segments contribute to an overall total in Tableau Next by adding percent of total in fewer clicks. Include this calculation in charts to quickly spot categories that stand out. Add percent of total to tables to review each value’s share alongside the total. For added insight without changing the view, apply percent of total to marks properties like tooltip or detail.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Add Percent of Total Using Quick Table Calculations

Compare how segments contribute to an overall total in Tableau Next by adding percent of total in fewer clicks. Include this calculation in charts to quickly spot categories that stand out. Add percent of total to tables to review each value’s share alongside the total. For added insight without changing the view, apply percent of total to marks properties like tooltip or detail.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, in a bar chart showing sales by category and sub-category, include percent of total as a label to evaluate each sub-category’s share of the total alongside sales.

**How:** From a measure’s context menu, select **Quick Table Calculation** | **Percent of Total**.

![Sankey chart in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_viz_quick_calc_percenttotal.png)

To set how the percentage is calculated across fields, select **Partition** or **Order By** from the Field on Marks menu option.

![Bar chart in Tableau Next showing percent totals in labels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_chart_quick_calc_percenttotal.png)