---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b244ad539ffd3c0c4aef3fc86ec71283fc96f224228aec0ca187f770f8fbf46f
title: Bar Charts Stacked to 100%
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_bar_stacked_100.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_bar_stacked_100.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba58e2787cf889e261597cd3596baceb534122053b10dbdca558c1c912373d4d
description: Use a bar chart stacked to 100 percent when you have multiple groupings and are interested in the proportions between values in each grouping, as well as each grouping's total.
products:
  - Cross Cloud
release: "264"
---
# Bar Charts Stacked to 100%

Use a bar chart stacked to 100 percent when you have multiple groupings and are interested in the proportions between values in each grouping, as well as each grouping's total.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Horizontal bar chart, stacked icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_barstk_sml.png)

For example, to compare the status of leads by campaign in a report, and also to compare the totals for each status, set record count as the X-axis, status as the Y-axis, and campaign as the Groupings value. The chart displays a single bar for each status, broken down by campaign, with each campaign shown in a different color.

The proportion of each campaign in each status is easy to compare, as are the totals for each status, but comparing a single campaign’s contribution to different statuses, or to the total, may be difficult.