---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6d66a1f5c0dbe09b84560de34eb21c4b1b313c1ec78b6726eba0dd39bda5d4b
title: Navigate Levels of Detail Faster with Dimension Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_dimension_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_dimension_hierarchy.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094a1124877f6864c53de78d2d09108ce9b53adaef1c44432ecdf6ff2e6a1eee
description: Explore data in Tableau Next efficiently with dimension hierarchies to move between high-level summaries and detailed breakdowns. Define hierarchies on related dimensions or date fields from a single data object or across multiple data objects in a semantic model. And include the hierarchy in visualizations or tables to roll up or drill down analysis more easily.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Navigate Levels of Detail Faster with Dimension Hierarchies

Explore data in Tableau Next efficiently with dimension hierarchies to move between high-level summaries and detailed breakdowns. Define hierarchies on related dimensions or date fields from a single data object or across multiple data objects in a semantic model. And include the hierarchy in visualizations or tables to roll up or drill down analysis more easily.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, visualize total sales by country, then drill into region and state to identify which locations are driving growth or contributing to declines. Or, in the table view, review profits by quarter, then roll them up to see performance for the year.

**How:** To create a dimension hierarchy, select Dimension Hierarchy from a semantic model’s New dropdown. Name the hierarchy, add its fields, and save it.

![Creating a dimension hierarchy in a semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_create_dimensional_hierarchy.png)

To add the hierarchy to a visualization or table, in the Visualization Builder, drag it onto Rows or Columns.

![Add a dimension hierarchy to a Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/tua__dimensional_hierarchy_viz.png)