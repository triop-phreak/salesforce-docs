---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79ed7beeebe8999f1c7728ea0f6fd73e0c6c9a270ddec44f881243baa136d127
title: Bring Salesforce Organizational Hierarchies into Tableau Next (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_viz_dashboard_metric_orghierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_viz_dashboard_metric_orghierarchy.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 551f814042558382ab3df1c75c2e4b29edb2187148cdd5bb6667f8275f4fc56a
description: Build Tableau Next visualizations, dashboards, and metrics that recognize your Salesforce organization's reporting structure. When you create a Hierarchy Logical View in your semantic model based on your Salesforce organizational hierarchy, you can group and filter data, drill down and roll up through reporting levels, and use the hierarchy across dashboards and metric detail pages. Create hierarchy views from manager hierarchies to track team performance, role hierarchies to analyze metrics across sales roles, or territory hierarchies to monitor sales targets by territory.
products:
  - Cross Cloud
release: "262"
---
# Bring Salesforce Organizational Hierarchies into Tableau Next (Beta)

Build Tableau Next visualizations, dashboards, and metrics that recognize your Salesforce organization's reporting structure. When you create a Hierarchy Logical View in your semantic model based on your Salesforce organizational hierarchy, you can group and filter data, drill down and roll up through reporting levels, and use the hierarchy across dashboards and metric detail pages. Create hierarchy views from manager hierarchies to track team performance, role hierarchies to analyze metrics across sales roles, or territory hierarchies to monitor sales targets by territory.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Why:** For example, create a sales visualization that rolls up sales across a manager hierarchy and drills down through each level of the reporting structure. In the dashboard, users can switch between Me, My Team, and Org views, and use the manager hierarchy to filter the visualization. The same manager hierarchy is also available on the metric detail page to filter related metrics.

**How:** To use an organizational hierarchy in a visualization, drag a hierarchy field from the Data pane onto the visualization to group, filter, drill down, and roll up data. To use an organizational hierarchy in a dashboard or metric, add the hierarchy as a filter.