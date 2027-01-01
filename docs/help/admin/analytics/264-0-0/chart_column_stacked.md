---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d84d6369c83c2f565803c8dcdc018326580d82d3b3516d692b3e75d4c488039b
title: Stacked Column Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_column_stacked.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_column_stacked.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eab880e34ef327221defc0cfda423c713fde8d4b19d8984ae61c637af0fc3059
description: Use a stacked column chart when you have multiple groupings and you’re interested in the proportions between values in each grouping, as well as each grouping's total.
products:
  - Cross Cloud
release: "264"
---
# Stacked Column Charts

Use a stacked column chart when you have multiple groupings and you’re interested in the proportions between values in each grouping, as well as each grouping's total.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Vertical column chart, stacked icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_colstk_sml.png)

For example, to compare the number of opportunities created each month by campaign source in a report, and also to compare the totals for each month, set record count as the Y-axis, created month as the X-axis, and source as the Groupings value. The chart displays a single bar for each month, broken down by source, with each source shown in a different color.

The proportion of each source in each month is easy to compare, as are the monthly totals, but comparing a single source’s contribution to different months, or to the total, may be difficult.