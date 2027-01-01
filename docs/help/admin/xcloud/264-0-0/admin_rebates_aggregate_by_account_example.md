---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27329d54d20b6ae5db9299b71499e47c3a4e8239ac67c0fd024f2c55a6aa09b2
title: Aggregate Payouts by Account (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_aggregate_by_account_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_aggregate_by_account_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1dbb51bb39c93e4ae7b253da714670c95f29101d242135f3f22815a85c15677
description: This example shows how you can use the Aggregate by Account template to aggregate transaction records for an account that’s added as a member in two rebate programs.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Aggregate Payouts by Account (Example)

This example shows how you can use the Aggregate by Account template to aggregate transaction records for an account that’s added as a member in two rebate programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Transaction Journal Records

Acme is an account in an org and is a beneficiary of multiple rebate programs where it’s enrolled as a member. The admin has created a lookup field on the Transaction Journal object for Account. Here are sample Transaction Journal records for January 2021.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e76">Member</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e79">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e82">Transaction Quantity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e85">Product Unit Price</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e88">Transaction Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Member" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d18673e76 ">
              <p style="margin-bottom:0;">Acme</p>
            </td>

            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Radius</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">5</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$100</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$500</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Radius</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">4</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$100</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$400</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Spectra</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">7</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$120</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$840</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Spectra</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">2</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$120</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$240</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Compass</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">10</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$60</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$600</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">Compass</td>

            <td data-label="Transaction Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e82 ">4</td>

            <td data-label="Product Unit Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e85 ">$60</td>

            <td data-label="Transaction Amount" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e88 ">$240</td>

          </tr>
        </tbody>
      </table>

## Rebate Program Rules

Acme is enrolled as a member in two active rebate programs.

- Rebate Program A: Offers revenue-based rebates. The program has 12 monthly payout periods.
- Rebate Program B: Offers volume-based rebates. The program has 12 monthly payout periods.

The program manager sets up the eligibility criteria for the rebate types in the rebate programs.

 
| Rebate Type | Eligibility Criteria |
| --- | --- |
| Revenue-Based | Include all transactions for Radius and Compass products. |
| Volume-Based | Include all transactions for Radius and Spectra products. |

The program manager sets up the benefit criteria for the rebate types in the rebate programs.

Rebate Program A has these benefit tiers:

- Tier X: Offers no rebate when the total transaction amount is less than $1500.
- Tier Y: Offers a 3% rebate when the total transaction amount exceeds $1501.

Rebate Program B has these benefit tiers:

- Tier 1: Offers no rebate when the total transaction quantity is less than 20 units.
- Tier 2: Offers a $2 rebate per unit when the total transaction quantity exceeds 21 units.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note For both the rebate types, the program manager selects the calculation definition as Aggregate\_by\_Account\_Member\_Transactions. The admin creates this definition by cloning the Aggregate by Account data processing engine template.

## Data Processing Engine

If an account has an active membership in multiple rebate programs, each Transaction Journal record is evaluated separately against each program’s eligibility criteria to get the aggregate values. You need not create separate Transaction Journal records to tie the membership for each rebate program.

For example, the first sample transaction record for Radius qualifies for aggregation for Rebate Program A and B because the rebate-type eligibility criteria in both programs include Radius products. The definition sums up the transaction amount and quantity and updates the total values in the Rebate Member Product Aggregate object. For each payout period, two aggregate records are created for an account. Each aggregate record shows a rebate type’s aggregate values for a member.

## Aggregate Data

These sample records are created in the Rebate Member Product Aggregate object for January.

     
| Record | Member | Payout Period | Rebate Type | Total Quantity | Total Transaction Amount |
| --- | --- | --- | --- | --- | --- |
| Record 1 | Acme in Rebate Program A | Jan FY21 | Revenue-Based | 23 | $1740 |
| Record 2 | Acme in Rebate Program B | Jan FY21 | Volume-Based | 18 | $1980 |

These values update whenever the scheduled flow runs. The flow triggers the data processing engine definition. The aggregate values on the payout calculation date for Jan FY21 are used to update the final payout amounts in the Member Payout object.

## Final Payouts

Acme receives these payouts based on the benefit tier they qualified for:

- For Rebate Program A, Acme receives a payout because the total transaction amount matches the criteria for Tier Y. The payout is $52.20 (3% of $1740).
- For Rebate Program B, Acme receives no payouts because the total quantity matches Tier 1.