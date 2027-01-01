---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01eff56fcbe5f206d04784ce8cd68a388daf46b574759a507615264a8f6a30d2
title: Grouped Bar Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_bar_grouped.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_bar_grouped.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3ea3d632c574f2715c3e2599059759be4d6aaa9fdba17bf78aedda0f9a91e5
description: Use a grouped bar chart when you have multiple groupings, and you want to compare values within a secondary grouping, but not the totals.
products:
  - Cross Cloud
release: "264"
---
# Grouped Bar Charts

Use a grouped bar chart when you have multiple groupings, and you want to compare values within a secondary grouping, but not the totals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Horizontal bar chart, grouped icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_bargrp_sml.png)

For example, to compare the amount of deals closed each month by lead source in a report, set amount as the X-axis, source as the Y-axis, and closing month as the Groupings value. The chart displays a set of bars for each source, one bar for each month. The monthly differences within a particular source are easy to compare.

You can also compare a given month across sources, but comparing the total number of leads for each source may be difficult.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip Use a stacked chart to compare totals.