---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd479d23207eece3e23cf79b3b704ff12402d732207bd2ca3bf306ca862351ac
title: Claim KPIs in Promotion P&L
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_displaying_payment_kpis_in_promotion_p_l.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_displaying_payment_kpis_in_promotion_p_l.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c0cd7ced18bd4b41d7bfbc66945e44fbcdfdf512de3234c9797536d271a718c
description: Understand how claim values are read from the Claim Tactic Measure Result tables and shown in the Promotion P&L.
products:
  - Consumer Goods
release: "264"
---
# Claim KPIs in Promotion P&L

Understand how claim values are read from the Claim Tactic Measure Result tables and shown in the Promotion P&L.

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

KPIs with # as the measure code are written back based on the status of the claim. For example, a write-back KPI with measure code ABC# writes back measures under the code ABCO for open claims, but writes back measures under the code ABCC for closed claims.

Claims don't always correspond to the KPI calculation time frame. Typically, the calculation time frame of a claim is the tactic time frame, but the reference date of the claim is outside of the tactic timeframe. To ensure that the claims related to the tactic aren’t missed, the system reads and shows the values that are outside the time frame in the Promotion P&L.

If the value belongs to the week or month that’s before the promotion or tactic time frame, then the value is added to the first week or month of the promotion or tactic time frame. If the value belongs to the week or month that’s after the promotion or tactic time frame, then the value is added to the last week or month of the promotion or tactic time frame.

Each promotion week or month can include multiple sub periods. Here’s how the funds are distributed:

- When a week or month is partially in the calculation time frame, the week value is distributed to the sub periods of the same week or month included in the time frame. The distribution is done proportionately by using weekday shares.
- When a week or month is completely outside the calculation time frame or when the total shares for the sub periods aren't found, the values outside the time frame are added to the first or last sub period of the promotion or tactic time frame.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Here are the time frames of a promotion.

![Four-week timeline showing the Promotion, Promotion Shipment, Tactic, and Tactic In-Store time frames, each starting on a different day](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example.png)

When a week or month falls partially within the promotion or tactic time frame

Here’s the configuration of a Read KPI:

- Aggregation Rule: Sum
- Total Calculation Rule: Sum
- Merge Rule: Sum
- Object Scope: Promotion
- Time Scope: Shipment

The promotion shipment time frame starts from the third day of Week 1 and ends on the last day of Week 2. The values of Week 1 and Week 2 are 100 each. Here’s the calculation of sub period values within the promotion weeks.

![Subperiod example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/subperiod_ex.png)

- Each sub period value within a promotion is calculated as: (Sub period share % / Total share % of the promotion sub period within the current week) × Week value.
- For Week 1, the week value of 100 is fully distributed into sub period 2 and sub period 3 that are within the promotion shipment time frame. So, sub period 2 is calculated as: 20 / (20+40) × 100 = 33.33. And, sub period 3 is calculated as: 40 / (20+40) × 100 = 66.67.
- For Week 2, as all the sub periods are within the promotion shipment time frame, the week value of 100 is distributed into all the three sub periods of Week 2. So, sub period 1 is calculated as: 40 / (40+20+40) × 100 = 40. And, sub period 2 and sub period 3 are calculated as 20 and 40 respectively.

When a week or month is completely outside the promotion or tactic timeframe

Here’s a configuration for a Read KPI:

- Aggregation Rule: Sum
- Total Calculation Rule: Sum
- Merge Rule: Sum
- Object Scope: Promotion Tactic
- Time Scope: Instore

The Tactic Instore time frame is completely within Week 3. The values of Week 3 and Week 4 are 100 each. Here’s the calculation of sub period values within the promotion week.

![Example distributing Week 3 and Week 4 values of 100 across sub periods, where the Week 4 value is added to the last sub period of Week 3 to give a sub period 3 value of 140](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/instore_tactic_ex.png)

- Each sub period value within a promotion is calculated as: (Sub period share % / Total share % of the promotion sub periods within the current week) × Week value.
- For Week 3, as all sub periods are within the tactic Instore time frame, the week value of 100 is distributed among all three sub periods of Week 3. Sub period 1 is calculated as: 40 / (40+20+40) × 100 = 40. And, sub period 2 and sub period 3 are calculated as 20 and 40, respectively.
- For Week 4, as the week is completely outside the Instore time frame, the week value of 100 is added to the last sub period of Week 3. So, the sub period 3 value is 140. The value for Week 3 becomes 200 (40+20+140).

The table shows the values after calculation.

![Values after calculation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/vals_after_calc.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

- In the Promotion P&L, the total value at the product level is calculated by applying the total calculation rule of the KPI to the weekly values. And the total values at the higher levels of the hierarchy are calculated by applying the aggregation rule of the KPI to the total values at lower levels.
- If the value belongs to a product that's not a part of the promotion, the value is still considered for calculation. The product is shown in the Promotion P&L and in the Product grid.
- When a custom calendar is activated, the values are calculated and shown for custom periods instead of weeks.