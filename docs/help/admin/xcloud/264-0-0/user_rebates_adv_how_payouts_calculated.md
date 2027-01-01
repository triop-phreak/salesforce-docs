---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f02c39b39a8977f2f883245c0735d9b75e7e506d3499729620953606d07fbbb
title: How Are Payouts Calculated?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_how_payouts_calculated.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_how_payouts_calculated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adcad6a8d392fc94e7a9d678f742a60526014a6cd92555a1d867974f5a76b954
description: Define the calculation basis of a rebate type and add a payout Frequency to specify how often payouts are settled. In the Advanced engine, payouts run on Data Cloud and you can decouple payouts from accruals so that cash disbursements settle on a different cadence than the accounting liabilities you recognize.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# How Are Payouts Calculated?

Define the calculation basis of a rebate type and add a payout Frequency to specify how often payouts are settled. In the Advanced engine, payouts run on Data Cloud and you can decouple payouts from accruals so that cash disbursements settle on a different cadence than the accounting liabilities you recognize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

These fields on a Program Rebate Type record determine how payouts are calculated in the Advanced Engine.

 
| Field | Description |
| --- | --- |
| Payout Frequency | Select how often payouts are settled (for example, Monthly, Quarterly, Biannually, or Annually), independent of the accrual frequency. |
| Calculation Method | Select the method for tiered benefits. Use Retrospective to apply the full qualified benefit value to the measure, or Stepped to apportion the value across tier boundaries. |
| Measure Type | Select the reward type: Amount Per Unit, Percentage of Revenue, Fixed Amount, or Custom. |
| Measure Field | The field in the aggregation object on which the payout is calculated. |
| Calculation Basis | Select Payout to enable payout calculations, or Payout and Accrual to run both from the same rebate type. |
| Aggregation Criteria | Defines how transactions are grouped for payout calculations. By default, the engine aggregates by Member only. To pay out by additional dimensions, configure Program Rebate Type Aggregation Field records to add up to three custom anchors (Anchor1, Anchor2, Anchor3), in addition to the built-in Account and Product anchors. |

After transactions are ingested into Data Cloud as Transaction Journal records, the advanced engine aggregates the eligible transactions for the payout period, applies the benefit tiers, and writes the results back to the core. Payout results are stored across three levels: Program Rebate Type Payout Source (per aggregate row), Program Rebate Type Payout (per rebate type), and Rebate Program Member Payout (the finalized amount per member). For example, a mid-period rate change or a late transaction automatically generates an adjustment entry.