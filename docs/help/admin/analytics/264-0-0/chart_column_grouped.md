---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3b522efb073dbfc938387d1b5b9d57962fc95116c2b55e712e5defa688a6218
title: Grouped Column Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_column_grouped.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_column_grouped.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d80504f1d06bb7ce923bdab48e98f7956f3e6c52679bf122d20d87a3072f51cf
description: Use a grouped column chart when you have multiple groupings, and you want to compare values within a secondary grouping, but not the totals.
products:
  - Cross Cloud
release: "264"
---
# Grouped Column Charts

Use a grouped column chart when you have multiple groupings, and you want to compare values within a secondary grouping, but not the totals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Vertical column chart, grouped icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_colgrp_sml.png)

For example, to compare the number of opportunities created each month by campaign source in a report, set record count as the Y-axis, created month as the X-axis, and source as the Groupings value. The chart displays a set of bars for each month, one bar for each campaign source. The differences between sources within a particular month are easy to compare.

You can also compare a particular source across months, but comparing the total number of opportunities for each month may be difficult.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip Use a stacked chart to compare totals.