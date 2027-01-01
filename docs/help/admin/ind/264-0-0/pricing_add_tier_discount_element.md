---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36ff8b8a00ce076cc53f9cdf0b8ade59a84ad328b3e8b32d2428916a674b062a
title: Understand the Difference Between Volume and Tier Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_tier_discount_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_tier_discount_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77705f5c4f7f5ac684e27d84c972eb5c061dc0b1fece2c25b2ee3c312e66fff7
description: Distinguishing between volume and tiered discounts is crucial for applying the most effective pricing strategies to your products. Both methods allow you to offer discounts based on quantity purchased, often within specified date ranges, and can be integrated into your pricing engine.
products:
  - Revenue Cloud
release: "264"
---
# Understand the Difference Between Volume and Tier Discounts

Distinguishing between volume and tiered discounts is crucial for applying the most effective pricing strategies to your products. Both methods allow you to offer discounts based on quantity purchased, often within specified date ranges, and can be integrated into your pricing engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Volume Discounts

Provides a single, reduced price per unit once a customer reaches a specified quantity threshold. For example, if a customer buys 60 units and the volume discount activates at 40 units, all 60 units will be priced at the lower rate. This method offers a simple and straightforward way to apply discounts based on the total quantity purchased.

Tiered Discounts

Provides different price points to different quantity ranges. This offers more granular control over pricing, as the price per unit can change multiple times within a single purchase.

Let's illustrate with an example:

Imagine you're purchasing 25 laptops for your organization, with a unit price of $200 USD. Your manufacturer offers the following tier-based discounts.:

- No discount for fewer than 10 laptops.
- 10% discount for every laptop when 10–19 laptops are purchased.
- 15% discount for every laptop when 20–29 laptops are purchased.

All tiers are included to calculate the price. Here’s how the discounts are applied and the total price is calculated for 25 laptops.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158546e125">Quantity</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158546e128">Discounts Applied</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158546e131">Total Price</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d158546e125 ">For 25 laptops</td>

          <td data-label="Discounts Applied" class="slds-cell-wrap" style="vertical-align:top;" headers="d158546e128 ">
            <p>No discounts applied for the first 9 laptops</p>
            <p>10% off for laptops 10–19</p>
            <p style="margin-bottom:0;">15% off for laptops 20–25</p>
          </td>

          <td data-label="Total Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d158546e131 ">(9 x $200) + (10 x $180) + (6 x $170) = $4620</td>

        </tr>
      </tbody>
    </table>

To conclude, volume discounts offer one reduced price for all units once a quantity threshold is met, while tiered discounts apply progressively lower prices to units as the quantity purchased increases across different ranges.