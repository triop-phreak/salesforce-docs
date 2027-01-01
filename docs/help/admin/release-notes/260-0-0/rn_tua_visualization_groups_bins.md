---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1d9c97e03aa52c04c0cbad4486c1965394b90a8ab0e571e022ff3d14be9d70
title: Reveal Patterns in Data Faster with Groups and Bins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_groups_bins.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_groups_bins.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1a9b81b400e0e273f26d0afc520a375c96204bb7fc21597de2e51174ef421c0
description: Segment dimension values into meaningful groups to compare performance across segments without changing the underlying data. For example, categorize states into Top 10, Bottom 10, and others based on profit ratio to highlight leading and underperforming states at a glance. Bucket continuous measure values into evenly sized bins to understand how data is distributed within ranges. For example, create bins on Sales to build a histogram that shows how order values are spread across ranges and identifies which bins contain the most orders.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Reveal Patterns in Data Faster with Groups and Bins

Segment dimension values into meaningful groups to compare performance across segments without changing the underlying data. For example, categorize states into Top 10, Bottom 10, and others based on profit ratio to highlight leading and underperforming states at a glance. Bucket continuous measure values into evenly sized bins to understand how data is distributed within ranges. For example, create bins on Sales to build a histogram that shows how order values are spread across ranges and identifies which bins contain the most orders.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To create a group, from a dimension field’s context menu, select **Create Group**. Name the group, define group members, and assign values to each member. To group unassigned values, select **Group Ungrouped Values**. Save the group.

![Create Group dialog box in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_viz_group_create.png)

![Tableau Next chart with grouping applied](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_viz_groups.png)

To create a bin, from a measure field’s context menu, select **Create Bin**. Name the bin and specify the bin size. Save the bin.

![Histogram in Tableau Next created using bins](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_viz_bins.png)