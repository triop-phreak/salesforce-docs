---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e45dda8aec586f33da252ad38498fe2653eaec03fe8abc433ea67343599583af
title: Key Performance Indicators in Price Volume Trend Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_pricing_analytics_price_volume_trend_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_pricing_analytics_price_volume_trend_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa49b824572eec1e1eb33f0786b16f0b51156aaa3964403711fed4d284a92547
description: Learn the definitions and calculations of key metrics in the Price Volume Trend dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Price Volume Trend Dashboard

Learn the definitions and calculations of key metrics in the Price Volume Trend dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| Average Price | Average selling price per unit across selected data | Total Revenue/Total Quantity Sold |
| Average Margin % | Average profit margin percentage on sold products | ((Avg Price − Avg Cost) / Avg Price) × 100 |
| Average Cost | Average unit cost of products sold | Total Cost / Total Quantity Sold |
| Average Order Size | Average number of units per order | Total Quantity Sold / Number of Orders |
| Average Discounts | Average discount applied per unit | (List Price − Net Price) / List Price × 100 (averaged) |
| Total Revenue | Total revenue generated from sales. | Sum of (Net Price × Quantity Sold) |