---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90590e40b88e3d37f9d0d3953d015443b78ace7e1b9e93e7c2e5e8a67c4f7bd7
title: Prepare the Pricing Context for Location-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_pricing_context_location_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_pricing_context_location_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d05cbb53de5f062b116e9a3ccdac0c28b82d5501660b5d33fb5bffd176104c65
description: Location-based pricing calculates rates for out-of-home and in-store products based on the number of stores or screens and the campaign duration. To configure this pricing, prepare the pricing context to support location counts. Then, create and activate a pricing procedure that uses the Per Store Per Week or Per Screen Per Week pricing model. After you create or update products, sync pricing data to make the latest product and pricing information available.
products:
  - Media
release: "264"
---
# Prepare the Pricing Context for Location-Based Pricing

Location-based pricing calculates rates for out-of-home and in-store products based on the number of stores or screens and the campaign duration. To configure this pricing, prepare the pricing context to support location counts. Then, create and activate a pricing procedure that uses the Per Store Per Week or Per Screen Per Week pricing model. After you create or update products, sync pricing data to make the latest product and pricing information available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud—Advanced.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note In the pricing procedure, replace the constant rate type picklist values, PerStorePerWeek and PerScreenPerWeek, with the exact values configured for the rate type field of the configured pricing procedure in your org. Make sure that the values match the configured picklist values exactly.

- **[Configure Location-Based Pricing for OOH and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_location_based_pricing.htm&release=264.0.0&type=5)**  
    Create and activate a pricing procedure to price out-of-home (OOH) and in-store products by store or screen per week.