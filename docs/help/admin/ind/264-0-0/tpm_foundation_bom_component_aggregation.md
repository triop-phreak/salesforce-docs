---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff4c20f03ba404de324f84fe750865ef270698654e9454dbd0f2f2653e23a06a
title: Aggregate BOM Component Values to Standard Products in Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_bom_component_aggregation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_bom_component_aggregation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49758ae4a9fa3f611beb545ae4bb81b873848e992a8b5f6bd52ffacaa70f1f61
description: Use the BOM Component Aggregation KPI definition type to aggregate sales and spend data directly from BOM components to their corresponding standard products for improved analysis and planning.
products:
  - Consumer Goods
release: "264"
---
# Aggregate BOM Component Values to Standard Products in Promotions

Use the BOM Component Aggregation KPI definition type to aggregate sales and spend data directly from BOM components to their corresponding standard products for improved analysis and planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions where Trade Promotion Management is enabled</td></tr></tbody></table>

The BOM Component Aggregation KPI definition type references an existing KPI that calculates values at the BOM component level and reads the values from the individual components. Components from different categories or brands can have their KPIs rolled up to the correct category or brand in the promotion. After you aggregate BOM component values to standard products in the promotion, you can roll them up into the customer business plan. This process leads to better analysis, planning, and more precise account plan values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note A KPI set can include up to 15 BOM Component Aggregation KPIs.