---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad0f93729df78ed49b1ae4a653e9623bc7e932b8bc733e34fcc07c95fcaf273
title: ERP-Consistent Accuracy in Manufacturing Cloud B2B Order Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ppp_pointer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ppp_pointer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76b4645d0193f9fab4ca81638c45f8c0709cf921600db17e1b4aeba7e9382e89
description: Price complex B2B orders with ERP-consistent accuracy in Manufacturing Cloud. Make sure the price on a Manufacturing Cloud order matches the final ERP invoice. Use Penny Perfect Pricing to apply contract prices, volume discounts, and condition hierarchies consistently.
products:
  - Manufacturing
release: "264"
---
# ERP-Consistent Accuracy in Manufacturing Cloud B2B Order Pricing

Price complex B2B orders with ERP-consistent accuracy in Manufacturing Cloud. Make sure the price on a Manufacturing Cloud order matches the final ERP invoice. Use Penny Perfect Pricing to apply contract prices, volume discounts, and condition hierarchies consistently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">required add-ons</a>.</td></tr></tbody></table>

## Use Case

A manufacturer sells to distributors and retailers under negotiated contract prices, volume tiers, and regional price lists. Pricing is maintained in the backend ERP, but orders are captured in Salesforce, so the price a rep quotes often differs from the price the ERP invoices. Finance and sales operations then reconcile discrepancies line by line, and customers dispute invoices. With Penny Perfect Pricing, the pricing calculator applies the same conditions, calculation steps, and rounding rules as your ERP, so the price on the order is the price on the invoice.

**Impact:** Give your team prices that match the ERP the first time, so you spend less time resolving invoice disputes and reconciling orders.

## Key Features

With Penny Perfect Pricing, you standardize how Manufacturing Cloud orders are priced:

- **Customer-specific contract pricing:** Apply negotiated account prices, with automatic fallback to customer-group or base list prices.
- **Scale and tiered volume discounts:** Configure graduated scales or threshold pricing based on order quantity or value.
- **Hierarchical condition lookups:** Search pricing conditions from the most specific level to the base price across account and product hierarchies.
- **Configurable calculation schemas:** Define the sequence of pricing steps, such as base price, discounts, surcharges, and taxes, to mirror your ERP.
- **ERP pricing data load:** Bring pricing conditions from your backend ERP into Salesforce for fast bulk lookup during pricing.
- **Compound taxes and unit-of-measure conversion:** Calculate primary and secondary taxes, and convert quantities to match the units your conditions are defined in.
- **Pricing waterfall:** Review which conditions were evaluated, applied, or excluded for each order line item.

To learn how to set up and use Penny Perfect Pricing, see [Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&type=5&language=en_US).