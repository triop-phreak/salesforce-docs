---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bcd6d30f16e520c29e3532289c6e126b327e6c41d2b20b722bf31e2cc40e7d8
title: Tiered - Stepped
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tier_stepped.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tier_stepped.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2e49e8b147cf213fd273673d0eca727c4a815c4fedf37e7c692f1439b431d52
description: In a stepped tier, the accrual rate increases as cumulative volume crosses tier thresholds, producing multiple output records per day when a boundary is crossed.
products:
  - Consumer Goods
release: "264"
---
# Tiered - Stepped

In a stepped tier, the accrual rate increases as cumulative volume crosses tier thresholds, producing multiple output records per day when a boundary is crossed.

### Required Editions

The engine calculates the accrual value based on the volume defined for a tier. You get multiple output records per day if volume crosses tier boundaries.

Cumulative volume is tracked throughout the accrual period.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

A rebate program set up for a quarter and the posting to a third-party software happens monthly.

Here are the tiers defined for the program.

  
| Tier | Units Sold per Day | Accrual Rate |
| --- | --- | --- |
| 1 | 0–50,000 | 1% of the units sold |
| 2 | 50,001 - 100,000 | 2% of the units sold |
| 3 | 100,001+ | 3% of the units sold |

First Month:

In the first month, a retailer sells 30,000 units per day. The engine calculates the accrued amount based on Tier 1. Therefore, accruals calculated = 30,000 units \* 1% accruals rate = $300. So, in the first month, you accrue $300 and post this amount to the third-party software.

Second Month:

The retailer sells 40,000 units per day. So, the average total value of product sold per day across two months is 70,000. Because the program is tiered-stepped, the engine calculates accruals based on tier 2, but the 2% is applied to only units above 50,000. Out of 50,000 units for tier 1, calculation for 30,000 units were done in the previous month. So, the remaining units of tier 1, that is 20,000 units, are calculated as tier 1. The additional 20,000 units are calculated as per tier 2. Therefore, the accruals calculated = (20,000 units \* 1%) + (20,000 units \* 2%) = $200 + $400 = $600.

Third and Final Month:

The retailer sells 45,000 units per day. So, a total of 115,000 units were sold. The accruals calculated = (30,000 units \* 2%) + (15,000 units \* 3%) = $600 + $450 = $1,050.

During the grace period, if any more units are sold, the accruals are calculated as per tier 3. No adjustments are needed for previous periods.

Alternate Scenario:

In the third month, the retailer sold only 20,000 units instead of 45,000 units. So, on an average, the retailer sold 90,000 units per day, qualifying for tier 2. Therefore, the accruals calculated = 20,000 units \* 2% accruals rate = $400.

During the grace period, if the retailer manages to sell 25,000 additional units, they qualify for tier 3. So, the accruals calculated = (10,000 units \* 2%) + (15,000 units \* 3%) = $200 + $450 = $650.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

This example shows input and output for tiered-retroactive.

Here are the tactic details.

- Tactic period: 2025-01-01 to 2025-03-31
- Accrual input code: SHIP
- Product ID: product 1
- Account ID: account 1
- Stepped Tiers:
    - Below 100 cases: 10 cents per case
    - From 100 cases to 200 cases: 20 cents per case
    - More than 200 cases: 30 cents per case
- Tier calculation on tactic level

For this tactic, here are the accrual rules.

      
| Rule ID | Rule Type | Date From | Date Thru | Volume From | Volume Thru | Value |
| --- | --- | --- | --- | --- | --- | --- |
| Tier1 | Dynamic\_Stepped\_Tier | 2025-01-01 | 2025-03-31 |   | 100 | 0.10 |
| Tier2 | Dynamic\_Stepped\_Tier | 2025-01-01 | 2025-03-31 | 100 | 200 | 0.20 |
| Tier3 | Dynamic\_Stepped\_Tier | 2025-01-01 | 2025-03-31 | 200 |   | 0.30 |

These are the inputs.

     
| Code | Product | Account | Date | Value | Cumulative |
| --- | --- | --- | --- | --- | --- |
| SHIP | Product 1 | Account 1 | 2025-01-15 | 70 | 70 |
| SHIP | Product 1 | Account 1 | 2025-02-15 | 70 | 140 |
| SHIP | Product 1 | Account 1 | 2025-03-15 | 70 | 210 |

Based on the input, here’s the generated output.

      
| ID | Code | Rule ID | Date | Value | Reason | Considered Input |
| --- | --- | --- | --- | --- | --- | --- |
| row1 | ACCR | tier1 | 2025-01-15 | 7 | Accrual | 70 |
| row2 | ACCR | tier1 | 2025-02-15 | 3 | Accrual | 30 |
| row3 | ACCR | tier2 | 2025-02-15 | 8 | Accrual | 40 |
| row4 | ACCR | tier2 | 2025-03-15 | 12 | Accrual | 60 |
| row5 | ACCR | tier3 | 2025-03-15 | 3 | Accrual | 10 |