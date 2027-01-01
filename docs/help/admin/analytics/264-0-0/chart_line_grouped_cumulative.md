---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5149e1c86114afcd35da7fce85be37820865cabaa63c2023a82a74e0305a3df4
title: Grouped Cumulative Line Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_line_grouped_cumulative.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_line_grouped_cumulative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245fbd5fca663ad5e7d57c806014c993e48c9e1b1adf63a06433e85a84eb37ec
description: Use a cumulative line chart when you have one important grouping representing an ordered set of data and one value to show, summed over time. Use a grouped line chart when you have multiple groupings—each with one important secondary grouping representing an ordered set of data—and one value to show.
products:
  - Cross Cloud
release: "264"
---
# Grouped Cumulative Line Charts

Use a cumulative line chart when you have one important grouping representing an ordered set of data and one value to show, summed over time. Use a grouped line chart when you have multiple groupings—each with one important secondary grouping representing an ordered set of data—and one value to show.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Line chart, grouped cumulative icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_linecumgrp_sml.png)

For example, to see the total amount of closed opportunities by day for each of the last three months in a report, set amount as the Y-axis, closing day as the X-axis, and closing month as the Groupings value. The chart displays a line for each month, with the line’s height representing the cumulative amount of closed opportunities up to and including that day.