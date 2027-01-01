---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15fde08a4673cff9d56781870db65a272c62b96b5d105f1756cd52b21ad71283
title: Calculate Accrual and Payout Amounts for a Single Payout Period (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_get_accrual_and_payout_amounts_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_get_accrual_and_payout_amounts_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a76b3358df6d17adec7cd0082522f20db05fd96dbf8522671180a366ef5cfe66
description: This example shows how you can calculate payouts and accruals for a member. Accruals help you project an amount, whereas payouts help you track actual rewards.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Calculate Accrual and Payout Amounts for a Single Payout Period (Example)

This example shows how you can calculate payouts and accruals for a member. Accruals help you project an amount, whereas payouts help you track actual rewards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Rebate Program

A company is running a rebate program for their partners in the APAC region. Acme is a member enrolled in the program. The program has a quarterly payout structure in which partners receive payouts every four months. The finance team wants to plan better for all upcoming expenditures during the next quarter by saving funds for these rebate payouts.

## Rebate Type

The program manager creates a volume-based rebate type and specifies these details.

- Measure Type: **Amount Per Unit**
- Measure Field: **Total Transaction Quantity**
- Calculation Basis: **Payout and Accrual**
- Accrual Rate: 5

When Rebate Management calculates the payout amount for a member based on the aggregate data, the accrual amount is calculated simultaneously. Rebate Management calculates payouts based on benefit tiers, but the accrual amount is calculated at a flat rate of $5 rebate per unit of Total Transaction Quantity.

## Benefit Tiers

Here’s the benefit structure.

   
| Benefit Tier | Minimum Value | Maximum Value | Applied Benefit Value |
| --- | --- | --- | --- |
| Tier 1 | 0 | 5000 | 0 |
| Tier 2 | 5001 | 10,000 | 2 |
| Tier 3 | 10,001 | Leave it blank | 5 |

## Member Payout and Accruals

The admin has scheduled the Rebate Orchestration flow to run on the last day of each month. The scheduled flow run updates the accrual and payout amounts for a member based on the aggregate data at that point in time.

Here’s how Rebate Management calculates the accrual and payout amounts every 30 days for Acme during the first quarter. The first quarter starts from Jan 01, 2021 and ends on April 30, 2021.

     
| Transaction Activity Date | Total Transaction Quantity | Last Calculation Date | Applied Benefit Tier | Payout Amount | Accrued Amount |
| --- | --- | --- | --- | --- | --- |
| Jan 12 | 2000 | Jan 31 | Tier 1 | $0 | $10,000 |
| Feb 18 | 6500 | Feb 28 | Tier 2 | $13,000 | $32,500 |
| Mar 09 | 8000 | March 31 | Tier 2 | $16,000 | $40,000 |
| April 25 | 11,000 | April 30 | Tier 3 | $55,000 | $55,000 |

In the first half of the quarter, the member didn’t attain a certain quantity threshold. As a result, payout calculations can provide an inaccurate view. But with accrual calculations running simultaneously, you can continue to project attainment values. Eventually, when the member begins to attain benefits at higher tiers during the end of the quarter, you have adequate funds for payout settlement.

#### See Also

- [How Do the Fields Work Together in a Rebate Type?](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_program_rebate_type.htm&release=264.0.0&type=5 "Review the fields in a Program Rebate Type record and understand how they work together to create an incentive structure. You can create a rebate type from the Related tab of a Rebate Program record.")
- [Accruals and Payouts](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_accruals_vs_payouts.htm&release=264.0.0&type=5 "Accrual is the potential financial commitment based on data projections, whereas payout is the amount that you actually pay based on the recorded transaction.")
- [How Are Accruals Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_accruals_calculated.htm&release=264.0.0&type=5 "Define the calculation basis of a rebate type and add an accrual rate to specify how to calculate accruals for members. Be better prepared with your finances for an ongoing period by accruing on a regular basis, even though the actual payout is settled at the end of a period. You can view the accrual and payout amounts of a member for each payout period.")