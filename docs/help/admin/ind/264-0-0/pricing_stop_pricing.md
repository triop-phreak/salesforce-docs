---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff91ed79faa51c1ea2e9ba6c092e4c6cf51985ffce7dd850a3752dab5c7e352
title: Stop Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_stop_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_stop_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d74e3808b8f893030c56895f8ca9f8a4dea6135bc6ad2e18d8da6fa12de6f0f
description: Use the Stop Pricing element to stop the execution of the pricing procedure for a particular line item. This element acts as a conditional flow control mechanism. With it, you can create pricing logic where certain conditions trigger an early exit from the pricing procedure.
products:
  - Revenue Cloud
release: "264"
---
# Stop Pricing

Use the Stop Pricing element to stop the execution of the pricing procedure for a particular line item. This element acts as a conditional flow control mechanism. With it, you can create pricing logic where certain conditions trigger an early exit from the pricing procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

When a line item reaches a Stop Pricing element:

- The pricing procedure stops processing that line item immediately.
- No subsequent pricing elements are executed for that line item.
- The current pricing values are used as the final price.
- During simulation, the Waterfall view shows where the pricing procedure stopped.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Stop Pricing only affects the specific line item that hits it. Other line items in the same transaction continue through the full pricing procedure normally.

## When to Use Stop Pricing

Use the Stop Pricing element to implement exclusive pricing logic where certain conditions should prevent further pricing calculations.