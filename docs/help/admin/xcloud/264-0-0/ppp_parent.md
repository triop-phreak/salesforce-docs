---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b119967c914c5e11cc48a90d102fc1e516f84588c865c24f644b7f683232928c
title: Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30e8d820484173e4efcc755031e41ae61c2ebe475d0be04e66ec6d2de5e8838b
description: Calculate precise, ERP-consistent prices for complex B2B sales transactions, so quoted orders match final ERP invoices.
products:
  - Manufacturing
release: "264"
---
# Penny Perfect Pricing

Calculate precise, ERP-consistent prices for complex B2B sales transactions, so quoted orders match final ERP invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

## About Penny Perfect Pricing

Penny Perfect Pricing provides a high-performance pricing calculator for high-volume B2B environments. It delivers consistent, automated pricing calculations that match your backend ERP system.

In the commercial operations, minor pricing discrepancies between quoted orders and final ERP invoices cause costly reconciliation cycles and delays. Penny Perfect Pricing reduces price-related disputes by enforcing uniform calculation logic, rounding rules, and condition hierarchies across order-processing channels.

## When to Use Penny Perfect Pricing

Use Penny Perfect Pricing to configure complex commercial pricing structures with the Pricing Calculator.

- **Customer-specific Contract Pricing:** Apply negotiated account contract prices with automated fallback to customer-group or base list prices.
- **Scale and tiered Volume Discounts:** Configure graduated scales (for example, the first 10 units at $10, the next 10 at $9) or threshold pricing (for example, 20 or more units at $8).
- **Hierarchical condition lookups:** Search pricing conditions across multi-level accounts and product hierarchies (customer account > customer group > region > base price; product > product group > product hierarchy).
- **Compound taxation and surcharges:** Calculate compound taxes.
- **ERP System Alignment:** Keep pricing logic and calculation rules consistent between your external ERP system and Salesforce.