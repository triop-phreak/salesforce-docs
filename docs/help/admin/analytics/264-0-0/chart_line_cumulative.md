---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ccb291a3b46457c23f71ad2213726bbb19aa30004d5d7336fafbc0f02c1249e
title: Cumulative Line Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_line_cumulative.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_line_cumulative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae18767ce183b6fcb26a9757801f83c29c2275814ab52c56683e3f91f2cd170
description: Use a cumulative line chart when you have one important grouping representing an ordered set of data and one value to show, summed over time.
products:
  - Cross Cloud
release: "264"
---
# Cumulative Line Charts

Use a cumulative line chart when you have one important grouping representing an ordered set of data and one value to show, summed over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Line chart, cumulative icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_linecum_sml.png)

For example, to see the total amount of closed opportunities by day in the current month in a report, set amount as the Y-axis and closing day as the X-axis. The chart displays one line, with the line’s height representing the cumulative amount of closed opportunities up to and including that day. You can't see the amount for any single day—only the cumulative amount.

If the data set contains a missing (null) value, Salesforce continues the line using the previous value in the data set.