---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c829da183b948f0440f475be6cf873a7a96a737382ad60361e57cae4fe2ce4fb
title: Tiered - Retroactive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tier_retroactive.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tier_retroactive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e0c510666923358948e2d65b6716556e4a3e8571c3b2d6106b275b8eb46cc2
description: The engine calculates the accrual value for the entire volume referencing the value of the highest tier achieved. Only one output is generated per day.
products:
  - Consumer Goods
release: "264"
---
# Tiered - Retroactive

The engine calculates the accrual value for the entire volume referencing the value of the highest tier achieved. Only one output is generated per day.

### Required Editions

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
| 1 | 0–50,000 | 1% of the total units sold |
| 2 | 50,001 - 100,000 | 2% of the total units sold |
| 3 | 100,001+ | 3% of the total units sold |

First Month:

A retailer sells 30,000 units per day. The engine calculates the accrued amount based on Tier 1. Therefore, accruals calculated = 30,000 units \* 1% accruals rate = $300. So, in the first month, you accrue $300 and post this amount to the third-party software.

Second Month:

The retailer sells 40,000 units per day. So, the average total value of product sold per day across two months is 70,000. Because the program is Tiered-Retroactive, the engine calculates accruals based on tier 2, and the 2% is applied to all 70,000 units. Therefore, the accruals calculated = 70,000 units \* 2% accruals rate = $1,400.

Because you’ve posted $300 to the third-party software, you post $1,100 as the accrued amount.

Third and final month:

The retailer sells 45,000 units per day in the last month of the quarter. So, on an average, the retailer sold 115,000 units per day, qualifying for tier 3. Therefore, the accruals calculated = 115,000 units \* 3% accruals rate = $3,450. Because $1,400 is already accounted for, the final accrual posted in the third month is $2,050.

If the retailer sells extra units within the grace period, accruals are calculated for these additional units. But, because the highest tier is already achieved, no adjustments are required for the previous periods.

Alternate Scenario:

In the third month, the retailer sold only 20,000 units instead of 45,000 units. So, on an average, the retailer sold 90,000 units per day, qualifying for tier 2. Therefore, the accruals calculated = 90,000 units \* 2% accruals rate = $1,800.

Because $1,400 is already accounted for, the final accrual posted in the third month is $400.

During the grace period, if the retailer manages to sell 25,000 other units, they qualify for tier 3. So, the accruals calculated are 115,000 units \* 3% = $3,450. Amount posted for this period is $3,450 (total) - $1,800 (already posted) = $1,650.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

This example shows input and output for tiered-retroactive.

Here are the tactic details.

- Tactic period: 2025-01-01 to 2025-03-31
- Accrual input code: SHIP
- Product ID: product 1
- Account ID: account 1
- Retroactive tiers:
    - Below 100 cases: 10 cents per case
    - From 100 cases to 200 cases: 20 cents per case
    - More than 200 cases: 30 cents per case
- Aggregation on tactic level

For this tactic, the accrual rules are configured considering only Volume From.

     
| Rule ID | Rule Type | Date From | Date Thru | Volume From | Value |
| --- | --- | --- | --- | --- | --- |
| Tier1 | Dynamic\_Retroactive\_Tier | 2025-01-01 | 2025-03-31 | \- | 0.10 |
| Tier2 | Dynamic\_Retroactive\_Tier | 2025-01-01 | 2025-03-31 | 100 | 0.10 |
| Tier3 | Dynamic\_Retroactive\_Tier | 2025-01-01 | 2025-03-31 | 200 | 0.10 |

These are the accrualperiod\_ingest records.

    
| ID | PeriodType | DateFrom | DateThru | UsageTag |
| --- | --- | --- | --- | --- |
| 2025\_01 | Financial\_Period | 2025-01-01 | 2025-01-31 | test\_0001 |
| 2025\_02 | Financial\_Period | 2025-02-01 | 2025-02-28 | test\_0001 |
| 2025\_03 | Financial\_Period | 2025-03-01 | 2025-03-31 | test\_0001 |
| 2025 | Financial\_Year | 2025-01-01 | 2025-12-31 | test\_0001 |

These are the inputs received based on the accrual rules.

     
| Code | Product | Account | Date | Value | Cumulative |
| --- | --- | --- | --- | --- | --- |
| SHIP | Product 1 | Account 1 | 2025-01-15 | 70 | 70 |
| SHIP | Product 1 | Account 1 | 2025-02-15 | 70 | 140 |
| SHIP | Product 1 | Account 1 | 2025-03-15 | 70 | 210 |

Based on the input, these are the generated output.

         
| Row ID | Code | Rule ID | Date | Financial Period | Financial Year | Value | Reason | Adjustment Type | Adjustment Period |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| row1 | ACCR | tier1 | 2025-01-15 | 2025\_01 | 2025 | 7 | Accrual | \- | \- |
| row2 | ACCR | tier1 | 2025-02-15 | 2025\_02 | 2025 | 7 | Accrual | \- | \- |
| row3 | ACCR | tier2 | 2025-02-15 | 2025\_02 | 2025 | 7 | Adjustment | Prior period | 2025\_01 |
| row4 | ACCR | tier2 | 2025-02-15 | 2025\_02 | 2025 | 7 | Accrual | \- | \- |
| row5 | ACCR | tier1 | 2025-03-15 | 2025\_03 | 2025 | 7 | Accrual | \- | \- |
| row6 | ACCR | tier2 | 2025-03-15 | 2025\_03 | 2025 | 7 | Accrual | \- | \- |
| row7 | ACCR | tier3 | 2025-03-15 | 2025\_03 | 2025 | 7 | Adjustment | Prior period | 2025\_01 |
| row8 | ACCR | tier3 | 2025-03-15 | 2025\_03 | 2025 | 7 | Adjustment | Prior period | 2025\_02 |
| row9 | ACCR | tier3 | 2025-03-15 | 2025\_03 | 2025 | 7 | Accrual | \- | \- |

Cases sold: 210 Applicable tier: 30 cents per case. Therefore, the total accrual calculated is 210\*30=63.