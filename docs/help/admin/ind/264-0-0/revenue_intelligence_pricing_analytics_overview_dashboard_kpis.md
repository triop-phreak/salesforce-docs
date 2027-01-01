---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d7b3da383138ae764cc6709bdb86fb4e618c3f2613c214a195f86d7c98bf109
title: Key Performance Indicators in Overview Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_pricing_analytics_overview_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_pricing_analytics_overview_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76535ce29944262bd0e8911aa7de92de3cdc9cfc658e441b0519b48f2159b2c8
description: Learn the definitions and calculations of key metrics in the Overview dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Overview Dashboard

Learn the definitions and calculations of key metrics in the Overview dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| Current Revenue | Total revenue generated within the selected reporting period. | Sum of revenue from all transactions in the selected time period. |
| Current Cost | Total cost incurred to deliver products or services in the selected period. | Sum of cost values associated with the transactions. |
| Current Margin | The difference between revenue and cost within the selected period. | Current Revenue – Current Cost. |
| Current Margin Percentage | The percentage of revenue that remains as profit after costs. | (Current Margin / Current Revenue) × 100. |
| Margin by Region | The margin percentage for each region. | (Total Revenue - Total Cost) / Total Revenue \* 100 |
| Revenue by Region | The total revenue across different regions. | Sum of all revenue in a given region |