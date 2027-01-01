---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2488793edebfb975d153ff215a9f1f08dade4ea9c27e609cd03221172bb52394
title: Accruals and Payouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_accruals_vs_payouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_accruals_vs_payouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4306bef7a452c427c957bdceee302b9b79ab4522c1b2ec470eac4f32be109f1f
description: Accrual is the potential financial commitment based on data projections, whereas payout is the amount that you actually pay based on the recorded transaction.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Accruals and Payouts

Accrual is the potential financial commitment based on data projections, whereas payout is the amount that you actually pay based on the recorded transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Accruals

To accurately plan for the upcoming financial period, your finance team must estimate monetary dues against a rebate program. Calculate accruals upfront at the start of a period to verify the potential payment that is due at the end of a month or quarter.

Calculate accruals by using:

- Actual transaction data to get a projected accrual rate.
- Account forecast data to set up benefit thresholds.

If partners aren't attaining a benefit threshold during a year to be eligible for payouts for certain periods, you can still accrue based on a predefined benefit tier value. You can accordingly save the funds for payouts based on your accrual calculations. By doing so, you’ll be better prepared with your finances if partners reach the higher threshold next year and you have to pay them.

## Payouts

Your account managers must know the exact amount that partners are supposed to receive as rebates for each payout period. When a partner is enrolled as a member in a rebate program, the program manager defines the eligibility criteria and benefit tiers for the applicable rebate types.

The payout period is decided based on the rebate program’s duration and frequency of payouts. Rebate Management computes the payouts within that period depending on how frequently the flows run and how regularly values get updated with each run. After the latest payout data is available, account managers can have effective conversations with partners on how to increase their threshold and scale their benefits. On the payout calculation date of a period, the payout amount at that point is the reward that the member receives.

#### See Also

- [Calculate Accrual and Payout Amounts for a Single Payout Period (Example)](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_get_accrual_and_payout_amounts_example.htm&release=264.0.0&type=5 "This example shows how you can calculate payouts and accruals for a member. Accruals help you project an amount, whereas payouts help you track actual rewards.")