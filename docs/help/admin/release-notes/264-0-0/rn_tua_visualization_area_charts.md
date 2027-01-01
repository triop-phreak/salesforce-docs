---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 889d574944d06fcc8930096c825f531831aa2f042c968b205c7cd3d7a95ec62b
title: Track Totals and Category Contributions Over Time with Area Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_visualization_area_charts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_area_charts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84eaea22cb141f4b429503ad55391674411bf9d5e185f28ade8faf99e7f4d80f
description: Visualize each category’s share of the total with the stacked, colored bands of Tableau Next area charts. Spot changes in overall volume and the distribution across categories over time. Choose continuous area charts to show values along an axis or discrete area charts to show values under separate headers.
products:
  - Cross Cloud
release: "264"
---
# Track Totals and Category Contributions Over Time with Area Charts

Visualize each category’s share of the total with the stacked, colored bands of Tableau Next area charts. Spot changes in overall volume and the distribution across categories over time. Choose continuous area charts to show values along an axis or discrete area charts to show values under separate headers.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, track monthly order quantities by region in a single chart to see changes in total demand and how that demand is distributed across regions.

**How:** In the Show Me pane, click the ![Discrete area chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/tua_areachart_discrete_thumbnail.png) thumbnail for a discrete area chart or ![Continuous area chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/tua_areachart_continuous_thumbnail.png) thumbnail for a continuous area chart. Drag **Order Date** to **Columns** and **Quantity** to **Rows**. Set Order Date to **Month** and aggregate Quantity as **Sum**. Drag **Region** to **Color**. Drag **Quantity** to **Label** to review the quantity for each region at each month.

![Stacked area chart showing monthly order quantities by region](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_areachart.png)