---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: add0adbf0468edc2731d59266149b5fb3e1c13caabeaaac4bc56a177ce3af025
title: Pie Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_pie.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_pie.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc3e21996a4cea2805025f5bbab0249a07e01644277588d9e6787ab0a5dd078
description: Use a pie chart when you have multiple groupings and want to show the proportion of a single value for each grouping against the total.
products:
  - Cross Cloud
release: "264"
---
# Pie Charts

Use a pie chart when you have multiple groupings and want to show the proportion of a single value for each grouping against the total.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Pie chart icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_pie_sml.png)

For example, to see the breakdown of your case queue by case status in a report, set record count for Values and status for Wedges. The chart displays a circle made up of wedges, each wedge representing the cases in a case status. Wedge size is proportional to the numbers of cases.

Pie charts are not ideal for comparing values that are close together or numerous small values.

Select Show Labels, Show Values, or Show Wedge % to include that information on the chart. (Only available with Chart Analytics 2.0.)