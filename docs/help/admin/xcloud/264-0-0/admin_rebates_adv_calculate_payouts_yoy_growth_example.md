---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 562e4dd15cbf05e69af403b82dce406f7e55d5ab9c1470d9d651b72e3630896b
title: Calculate Payouts for Year-Over-Year Growth (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_calculate_payouts_yoy_growth_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_calculate_payouts_yoy_growth_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d23de0dfd9ee6e986abc04b061cf2ed5897b702f662c910831e9cba16dd48bb8
description: This example shows how payouts are calculated for a growth-based rebate type by comparing a member's current period revenue against baseline revenue from the same period in the prior year.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Calculate Payouts for Year-Over-Year Growth (Example)

This example shows how payouts are calculated for a growth-based rebate type by comparing a member's current period revenue against baseline revenue from the same period in the prior year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Rebate Program

A company is running a growth incentive program for their industrial supply partners. Industrial Supply Co. is a member enrolled in the program. The finance team wants to evaluate and pay out growth-based incentives annually.

## Rebate Type

The program manager creates a growth-based rebate type and specifies these details:

- **Calculation Type:** Growth Based
- **Growth Qualifier Dimension:** Revenue
- **Growth Measure Dimension:** Revenue
- **Growth Frequency:** Annual
- **Calculation Method:** Retrospective
- **Calculation Basis:** Payout

## Benefit Tiers

The engine evaluates the growth rate achieved in the current period compared to the baseline period and applies the corresponding tier benefit:

   
| Tier Name | Minimum Growth % | Maximum Growth % | Applied Benefit |
| --- | --- | --- | --- |
| Tier 1 | 10.00% | 20.00% | 3% of Revenue |
| Tier 2 | 20.01% | Leave blank | 5% of Revenue |

## Transaction Data

The following revenue totals are ingested into Data Cloud for baseline and current period processing:

   
| Member | Baseline Period (April 2025) Revenue | Current Period (April 2026) Revenue | Calculated Growth Rate |
| --- | --- | --- | --- |
| Industrial Supply Co. | $100,000 | $125,000 | 25% |

## Member Payouts

The admin runs the required Data Processing Engine definitions in sequence to calculate payouts.

       
| Member | Payout Period | Current Revenue | Growth Rate | Qualified Tier | Applied Benefit Rate | Payout Amount | Payout Sources Created |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Industrial Supply Co. | April 2026 | $125,000 | 25% | Tier 2 | 5% | $6,250 | 1 |

Growth Rate = ($125,000 - $100,000) / $100,000 \* 100 = 25%

Payout Amount = $125,000 \* 5% = $6,250