---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f15a75fbf5618e66b4f5408eb9d57ff4e449449cdb062b4df4a7486824e9b46
title: Funnel Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_funnel.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_funnel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0cc062916f242d6d60465da28b61e1448dd94df8461eb3322d175a0e409d222
description: Use a funnel chart when you have multiple groupings in an ordered set and want to show the proportions among them.
products:
  - Cross Cloud
release: "264"
---
# Funnel Charts

Use a funnel chart when you have multiple groupings in an ordered set and want to show the proportions among them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Funnel chart icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_funnel_sml.png)

For example, to see the amount of opportunities in each stage in a report, set amount for Values and stage for Segments. Since the Opportunity: Stage field is an ordered picklist, the stages are sorted in the same order as the picklist, with each segment representing the amount for that stage. Funnel charts are useful for showing the flow of opportunities through the stages; a substantially larger segment may indicate a bottle-neck at that stage.

Select Show Labels, Show Values, or Show Segment % to include that information on the chart.