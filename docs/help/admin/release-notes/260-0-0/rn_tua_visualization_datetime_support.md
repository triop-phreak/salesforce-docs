---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09b3c4be428eb264ae6bf15e71a6ceae2210147fea059d613c9ebbfe7d7c3bf0
title: Perform Deeper Analysis with Finer Time Granularity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_datetime_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_datetime_support.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78da027f45e5729ebb8df6a409fa4fef322ae633c00ccade80cf2f42ae753812
description: Uncover greater precision in analyzing data trends using hour, minute, and second levels from DateTime fields in Tableau Next. Analyze near real-time activity by using these fields in visualizations and tables to filter, sort, and aggregate data for deeper insights. Time values also appear in tooltips and on axes, making it easy to review exact timestamps. Previously, you could analyze time-based data only at the year, quarter, month, and day levels.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Perform Deeper Analysis with Finer Time Granularity

Uncover greater precision in analyzing data trends using hour, minute, and second levels from DateTime fields in Tableau Next. Analyze near real-time activity by using these fields in visualizations and tables to filter, sort, and aggregate data for deeper insights. Time values also appear in tooltips and on axes, making it easy to review exact timestamps. Previously, you could analyze time-based data only at the year, quarter, month, and day levels.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, view cases created by departments over time. Then drill to the hour level to pinpoint periods of increased case activity.

**How:** To drill down by time unit, open a date field’s context menu in a visualization or table. Select a time unit from Date Part or Date Value.

![Time field’s context menu in Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/run_tua_viz_time_support.png)

![Timestamp with time unit included in a Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/run_tua_viz_time_stamp.png)