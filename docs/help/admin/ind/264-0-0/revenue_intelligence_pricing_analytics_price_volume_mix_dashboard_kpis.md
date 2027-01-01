---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f317844c5b321063aab4abca2d71ea8066be166545410ff676ffa3b05ec3032e
title: Key Performance Indicators in Price Volume Mix Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_pricing_analytics_price_volume_mix_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_pricing_analytics_price_volume_mix_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08373c0f1bf9a4bb7389d414713ba4a9f31fbcc7f1e57d06b9451aea664993f3
description: Learn the definitions and calculations of key metrics in the Price Volume Mix dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Price Volume Mix Dashboard

Learn the definitions and calculations of key metrics in the Price Volume Mix dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| Previous Revenue | Revenue generated from the product or product line during the previous period. | Sum of revenue from all transactions for the selected product in the previous period. |
| Price Increase | The impact of any price increases on revenue for the selected period. | (New Price - Old Price) \* Quantity Sold. |
| Price Decrease | The impact of any price decreases on revenue for the selected period. | (Old Price - New Price) \* Quantity Sold. |
| Volume Increase | The decrease in the quantity of products sold compared to the previous period. | Previous Quantity Sold - Current Quantity Sold. |
| Current Revenue | Total revenue generated from the selected product or product line in the current period. | Sum of revenue from all transactions for the selected product in the current period. |
| Previous Margin | Margin from the product or product line during the previous period. | Previous Revenue - Previous Cost |
| Current Margin | Margin from the product or product line in the current period. | Current Revenue - Current Cost |
| Cost Increase | The increase in costs related to the product or product line for the selected period. | (Current Cost - Previous Cost) \* Quantity Sold |
| Cost Decrease | The decrease in costs related to the product or product line for the selected period. | (Previous Cost - Current Cost) \* Quantity Sold |
| Price Impact | Analyzes how changes in price affect overall revenue and margin. | Price Difference \* Volume |
| Volume Impact | Analyzes how changes in volume affect overall revenue and margin. | (New Volume - Base Volume) \* Base Price |
| Mix Impact | Analyzes how changes in product mix affect overall revenue and margin. | Change in Product Mix \* Average Margin per Product |