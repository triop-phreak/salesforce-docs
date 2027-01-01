---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4f215fe0adff8ed3ae5d22d2891dbcff7145e55941c417bcf3e8b508099b53a
title: Grouped Line Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_line_grouped.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_line_grouped.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45b4997423d354c93dced37d1d4e982fe12461fb9071379508fbc9f03e62eb9c
description: Use a grouped line chart when you have multiple groupings—each with one important secondary grouping representing an ordered set of data—and one value to show.
products:
  - Cross Cloud
release: "264"
---
# Grouped Line Charts

Use a grouped line chart when you have multiple groupings—each with one important secondary grouping representing an ordered set of data—and one value to show.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Line chart, grouped icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_linegrp_sml.png)

For example, to see monthly leads by lead source in a report, set record count as the Y-axis, created month as the X-axis, and source as the Groupings value. The chart displays a line for each source, connecting that source's record count totals for each month. Each line spans the earliest to the latest month containing data. Comparing the total numbers for each month may be difficult.

Salesforce does not plot missing (null) values. If a missing value occurs in the middle of a data set, Salesforce displays a gap in the line.