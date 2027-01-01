---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63cb25a2822763b187b9cb728520d76c30df28371878a2ef853ca74c9e138ed0
title: Key Performance Indicators in Price Waterfall Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_pricing_analytics_price_waterfall_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_pricing_analytics_price_waterfall_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa6f7dc4009968ef8929d8d9c42049cf16cc9af8a8a81f5abd81488691d3ae48
description: Learn the definitions and calculations of key metrics in the Price Waterfall dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Price Waterfall Dashboard

Learn the definitions and calculations of key metrics in the Price Waterfall dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| List Price | The standard price set for a product before any adjustments. | The baseline price before applying any discounts or rebates. |
| Discount | The reduction applied to the list price as part of a pricing strategy or deal negotiation. | List Price – Net Price |
| Net Price | The final transaction price after applying all discounts. | List Price – Discount |
| Product Cost | The cost to produce or deliver the product or service. | Direct cost associated with the product (e.g., materials, labor, etc.). |
| Pocket Margin | The profit retained after subtracting product cost from the net price. | Net Price – Product Cost |
| Price Waterfall | The impact of price adjustments on revenue and margin. | Revenue after each pricing step (e.g., discounts, rebates) |
| Discount Impact | The impact of discounts on the final price and margin. | Original Price - Discount Given |