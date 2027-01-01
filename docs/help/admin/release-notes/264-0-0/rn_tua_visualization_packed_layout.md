---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fbb905a9599b05bcd6b9656245ec784999132761defd37d38430acc16cdbfd8
title: Compare Proportions and Show Hierarchies with Packed Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_visualization_packed_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_packed_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 357c4bcd96b81f1222b10286174ae4c926737a4d917002de674cc2ef2e92cc0b
description: Use treemaps to visualize category and subcategory hierarchies and compare each category’s share of the total. Create packed bubble charts to compare relative values across categories and quickly identify the largest and smallest contributors. Container panes in the Packed layout visually group marks to show how sub-categories roll up into categories.
products:
  - Cross Cloud
release: "264"
---
# Compare Proportions and Show Hierarchies with Packed Layouts

Use treemaps to visualize category and subcategory hierarchies and compare each category’s share of the total. Create packed bubble charts to compare relative values across categories and quickly identify the largest and smallest contributors. Container panes in the Packed layout visually group marks to show how sub-categories roll up into categories.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, compare order quantities for each region by category and sub-category in a single packed layout chart to identify the largest contributors and see how total demand is distributed.

**How:** In the Show Me pane, click the ![Treemap chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/tua_treemap_thumbnail.png) thumbnail for treemap chart or ![Bubble chart thumbnail in the Show Me pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/tua_bubblechart_thumbnail.png) thumbnail for a bubble chart. From the Data pane, drag **Region**, **Category**, and **Sub-Category** to **Detail** in that order. Drag **Quantity** to **Size**.

![Treemap showing order quantities by sub-category, grouped within category and region containers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_treemap_chart.png)

![Packed bubble chart showing order quantities by sub-category, grouped within category and region containers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_bubble_chart.png)