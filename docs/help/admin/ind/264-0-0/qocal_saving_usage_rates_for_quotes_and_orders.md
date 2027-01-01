---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd2f6d3c008015a0eeeb6e8ed4e4f8b42ebfa3ba597e507981a232a1ba7bd86
title: Saving Usage Rates for Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_saving_usage_rates_for_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_saving_usage_rates_for_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e3b7d50f21507fde108d5d9d689d49b2e3457319efc6142f3fb2cccbaa8be17
description: Automatically save current usage rates by generating rate card entries when you save a quote or order. This process helps maintain rate consistency during the sale, even if the product catalog is updated later.
products:
  - Revenue Cloud
release: "264"
---
# Saving Usage Rates for Quotes and Orders

Automatically save current usage rates by generating rate card entries when you save a quote or order. This process helps maintain rate consistency during the sale, even if the product catalog is updated later.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To enable automatic rate capture, configure the Revenue Cloud transaction processing type with RatingPreference set to `Fetch`. The Place Sales Transaction (PST) API uses this value only when the request payload doesn't specify transaction processing preferences. If the payload specifies a preference, the PST API ignores all preferences from the default transaction processing type. For example, if the product configurator sends a value for the configurationPref in the payload, the API ignores the default RatingPreference value, and automatic rate capture doesn't occur.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## How Rate Capture Works

To support rate stability, Revenue Cloud saves usage rates at the beginning of the sales process. This prevents future catalog changes from affecting quotes in progress and helps maintain rate consistency from the quote to the order.

Revenue Cloud automatically captures catalog rates during the quoting process:

- When you save a quote, Revenue Cloud captures the current catalog rates and generates a Quote Line Rate Card Entry record, which prevents subsequent catalog updates from impacting the quote.
- When you successfully order the quote, Salesforce transforms those records into Order Item Rate Card Entry records to maintain the exact rates for the order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When you add quote line items from a related list, Revenue Cloud doesn't create the quote line rate card entries immediately. The entries are created the next time the pricing service is invoked, such as when you edit a quote line item, save the quote, or assetize the quote.