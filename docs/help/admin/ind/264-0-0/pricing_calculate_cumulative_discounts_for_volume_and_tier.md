---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25b69f9b6014ce3d084c033a24705cc8feefca1ced404dd49c9d7f5bf2fdc208
title: Cumulative Pricing Using Volume or Tier Discount Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_cumulative_discounts_for_volume_and_tier.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_cumulative_discounts_for_volume_and_tier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f998287b278b3670aaa8d869422558c3c4d78fa79fcedf2c6b53a0554651f7c
description: Customers can apply volume or tier-based discounts to a line item based on aggregated product quantities, whether from past purchases (asset quantity) or multiple line items within the same quote or order.
products:
  - Revenue Cloud
release: "264"
---
# Cumulative Pricing Using Volume or Tier Discount Elements

Customers can apply volume or tier-based discounts to a line item based on aggregated product quantities, whether from past purchases (asset quantity) or multiple line items within the same quote or order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

This ability to aggregate quantities, from current transactions or historical purchases, is crucial for effective discounting. It allows customers to receive cumulative quantity discounts based on defined rules, incentivizing larger purchases over time and honoring negotiated pricing commitments.

By using cumulative pricing, discounts are applied based on the total quantity from past purchases or multiple line items within the same transaction, rather than just individual line item quantities. This method ensures that the pricing engine considers the full scope of a customer's purchasing activity when calculating discounts.

## Applying Cumulative Quantity to Volume Discounts

When you apply cumulative pricing to the Volume Discount element, the aggregated quantity is provided through the AggregatedQuantity\_std context tag. This aggregated quantity is calculated from the customer's pricing contract (when the contract's aggregation strategy is set to Cumulative) and represents the sum of quantities from past purchases.

For example, if the aggregated quantity from past purchases is 6 units and the current line item quantity is 2 units, the total cumulative quantity becomes 8 units. If your discount tier offers 10% off for 5-10 units, this discount will be applied to the currently purchased 2 units, even though only 2 items were purchased in the current transaction.

## Applying Cumulative Quantity to Tier Discounts

Similarly, when you apply cumulative pricing to the Tier Discount element, it exposes the Cumulative Tier Quantity input variable. This input variable is mapped to a context tag and passed by the transaction system. This value helps the pricing engine determine which tiers are relevant.

For example, let’s assume that the cumulative tier quantity is 3 units, and the current line item quantity is 6 units. If your pricing structure has an initial tier with no discount for 1 to 3 units, this tier would be filled by the cumulative quantity of 3. The current line item quantity of 6 would then be spread across subsequent tiers such as, 4-7 units and 8-10 units, potentially leading to a higher overall discount than if only the line item quantity was considered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For active orders or assets, cumulative pricing requires Contract Pricing Volume or Tiered Discounts. However, when simulating a pricing procedure, you can use cumulative quantity independently, without Contract Pricing.