---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd842432c981476ccfba62a7d3924cc78bbddb12ff2ad85cf01451d235a246da
title: "Limit Example: Promotion"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_limit_example_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_limit_example_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48a9d1a9cb21cb5b9063cbdea4b8304cf42bb72cc02c86f341fe8e3bb0e95107
description: Find example scenarios showing how the products, tactics, KPIs, and weeks soft limits for a promotion combine, and when slightly exceeding one limit is still supported.
products:
  - Consumer Goods
release: "264"
---
# Limit Example: Promotion

Find example scenarios showing how the products, tactics, KPIs, and weeks soft limits for a promotion combine, and when slightly exceeding one limit is still supported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Promotions and account plan soft limits are validated by the system. See the most important promotion limits and the rationale behind these limits.

These examples can be transferred to an account plan. But as the tactic dimension in the examples isn’t relevant for account plans, the dimensions aren't considered for the account plans.

## Soft Limit Per Dimension

A combination of these dimensions creates the number of cells that indicate whether a promotion P&L can be handled:

- Products
- Tactics
- KPIs
- Weeks

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d21967e88">Dimension</th>
          <th class="slds-cell-wrap" scope="col" id="d21967e91">Soft Limit</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e88">
            <p>Products</p>
          </td>
          <td class="slds-cell-wrap" data-label="Soft Limit" headers="d21967e91">1,000</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e88">Tactics</td>
          <td class="slds-cell-wrap" data-label="Soft Limit" headers="d21967e91">15</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e88">KPIs</td>
          <td class="slds-cell-wrap" data-label="Soft Limit" headers="d21967e91">130</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e88">Weeks</td>
          <td class="slds-cell-wrap" data-label="Soft Limit" headers="d21967e91">78</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e88">Minimum number of cells</td>
          <td class="slds-cell-wrap" data-label="Soft Limit" headers="d21967e91">152,100,000</td>
        </tr>
      </tbody></table>

If the dimensions of all soft limits are at the maximum simultaneously, the calculation engine and the user interface deal with close to 152.1 million data cells. This number is significantly higher than the capabilities as the technical upper limit is between 20–30 million data cells.

Soft limit of one dimension can exceed slightly if other dimensions in combination are significantly below their soft limits so that the maximum number of cells (products x tactics x KPIs x weeks) remains below the limit of 20 million data cells. See these examples for possible scenarios.

**Example 1**

Here are two scenarios where the dimensions and the number of required data cells are below the soft limits.

| Dimension | Soft Limit per Dimension | Scenario 1 | Scenario 2 |
| --- | --- | --- | --- |
| Products | 1,000 | 30 | 50 |
| Tactics | 10 | 2 | 3 |
| KPIs | 100 | 100 | 50 |
| Weeks | 78 | 5 | 10 |
| Minimum number of cells | — | 30,000 | 75,000 |

**Example 2**

Here are two scenarios where one dimension limit is slightly exceeded, but the combination is supported:

- Scenario 1: The Products dimension exceeds the specified soft limit, but the other dimensions are within their specified soft limits and the maximum number of cells are within the overall cell limit.
- Scenario 2: The KPIs' dimension exceeds the specified soft limit, but the other dimensions are within their specified soft limits and the maximum number of cells are within the overall cell limit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note To support such scenarios, request the Product Management Team to review and adopt the software validation for a soft limit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d21967e286">Dimension</th>
          <th class="slds-cell-wrap" scope="col" id="d21967e289">Soft Limit per Dimension</th>
          <th class="slds-cell-wrap" scope="col" id="d21967e292">Scenario 1</th>
          <th class="slds-cell-wrap" scope="col" id="d21967e295">Scenario 1</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e286">Products </td>
          <td class="slds-cell-wrap" data-label="Soft Limit per Dimension" headers="d21967e289">1,000 </td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e292">1,250</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e295">100</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e286">Tactics </td>
          <td class="slds-cell-wrap" data-label="Soft Limit per Dimension" headers="d21967e289">10</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e292">1</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e295">1</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e286">KPIs </td>
          <td class="slds-cell-wrap" data-label="Soft Limit per Dimension" headers="d21967e289">100</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e292">75</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e295">175</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e286">Weeks </td>
          <td class="slds-cell-wrap" data-label="Soft Limit per Dimension" headers="d21967e289">78</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e292"> 52</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e295">52</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Dimension" headers="d21967e286">
            <p>Minimum number of cells</p>
          </td>
          <td class="slds-cell-wrap" data-label="Soft Limit per Dimension" headers="d21967e289">—</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e292">4,875,000</td>
          <td class="slds-cell-wrap" data-label="Scenario 1" headers="d21967e295">910,000</td>
        </tr>
      </tbody></table>

Example 3

Here are two scenarios that aren’t supported:

Scenario 1: The Products and Week dimensions exceed the specified soft limits, but the other dimensions are within the specified soft limits and the maximum number of cells also exceeds the soft limit.

Scenario 2: The Tactics and KPIs dimensions exceed the specified soft limits, but the other dimensions are within the specified soft limits and the maximum number of cells also exceeds the soft limit.

| Dimension | Soft Limit per Dimension | Scenario 1 | Scenario 1 |
| --- | --- | --- | --- |
| Products | 1,000 | 1,500 | 900 |
| Tactics | 10 | 7 | 20 |
| KPIs | 100 | 90 | 131 |
| Weeks | 78 | 100 | 52 |
| Minimum number of cells | — | 94,500,000 | 122,616,000 |