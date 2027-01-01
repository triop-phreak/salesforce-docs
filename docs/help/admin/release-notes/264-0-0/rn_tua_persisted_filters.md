---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 431a7e28abf5e55d06b4f4eda5c4bd70d1f49e43b4461790987c57ae696a950f
title: Understand Persisted Filters in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_persisted_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_persisted_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6a115f9488868b4aeba93bc01096638d21fccf7e7d509aed74a7d53f79fa87c
description: In Tableau Next, you follow metrics that matter most to you, so it’s important for any filters that impact the metric’s value to be clear. When you open a metric that has a filter added from a dashboard or a visualization, you now see the filter displayed on the metric’s detail page with all other filters—even if the filter isn’t included in the metric’s additional dimensions.
products:
  - Cross Cloud
release: "264"
---
# Understand Persisted Filters in Tableau Next

In Tableau Next, you follow metrics that matter most to you, so it’s important for any filters that impact the metric’s value to be clear. When you open a metric that has a filter added from a dashboard or a visualization, you now see the filter displayed on the metric’s detail page with all other filters—even if the filter isn’t included in the metric’s additional dimensions.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** When you open a metric from a dashboard, review the filters in the left side of the metric details page. All filters, including those not listed as additional dimensions in the metric's definition, are listed here.

![The Filter Metric pane that includes a tooltip for a filter that explains that the filter isn't in the metric's additional dimensions set by an analyst.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_persisted_filter.png)

#### See Also

- [Interact with Dashboard Filters](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_filters.htm&language=en_US)