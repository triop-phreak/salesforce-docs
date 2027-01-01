---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae2fec2f017d51acd113818ef57e7cf96b0e1abf550fe2ce12a5e8445bbd6b09
title: Track Per-Level Taxes on Line Items (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_per_level_taxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_per_level_taxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 907acf25a801b7bd2440063a20bfc1f4085aa3741cf6ecee8ab0bf4f884f1be2
description: "Beginning with B2C Commerce 26.10, Multiple Tax Levels is generally available to all merchants. Your tax-provider integration can now store individual tax items on a line item, such as federal, state, county, or local tax. B2C Commerce aggregates those items into one tax amount and uses that amount for totals. There is nothing to turn on. Behavior is opt-in: if a line item has no tax items, you still set the aggregated tax value directly."
products:
  - Cross Cloud
release: "264"
---
# Track Per-Level Taxes on Line Items (Generally Available)

Beginning with B2C Commerce 26.10, Multiple Tax Levels is generally available to all merchants. Your tax-provider integration can now store individual tax items on a line item, such as federal, state, county, or local tax. B2C Commerce aggregates those items into one tax amount and uses that amount for totals. There is nothing to turn on. Behavior is opt-in: if a line item has no tax items, you still set the aggregated tax value directly.

**Where:** This change applies to B2C Commerce in all editions. Shopper Baskets, Shopper Orders, and Shopper Customers return the breakdown. Script API uses `LineItem.setTaxes()` and `LineItemTax`.

**How:** Set up to 10 `LineItemTax` objects on a line item in a basket calculation hook. Each tax item requires an ID and a rate. Value is optional; if you omit it, the platform computes it. SCAPI returns the aggregate on `tax` and `taxRate`, and the breakdown in `taxItems` as `id`, `rate`, and `value`. Custom attributes are supported on `LineItemTax`. Order export includes `tax-items` from version 26.5. Salesforce Order Management receives the individual tax items, including custom attributes when the same custom attribute ID exists on both systems.

#### See Also

- [_Salesforce Help_: Multiple Tax Levels in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_multiple_tax_levels.htm&language=en_US)