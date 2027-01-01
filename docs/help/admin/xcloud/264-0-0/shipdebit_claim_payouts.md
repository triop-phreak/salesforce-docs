---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfe7f66bdc0140fd38f0bb99c9dbd3d0ce10810230a62ccda3213e3493e777ae
title: Ship and Debit Claim Amounts and Aggregates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_claim_payouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claim_payouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a090f66acda6ae491991372c2a42cc338b2628c8b595d6afe463bf2244db566c
description: Use Rebate Claim records to track the claims submitted by partners for ship and debit programs. View the total claimed amount and the total claimed quantity for each product for a program member by using the Rebate Member Claim Aggregate records.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Ship and Debit Claim Amounts and Aggregates

Use Rebate Claim records to track the claims submitted by partners for ship and debit programs. View the total claimed amount and the total claimed quantity for each product for a program member by using the Rebate Member Claim Aggregate records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

## View Claim Quantity and Amount

Rebate Claim records of the Ship and Debit claim type capture information about the claims submitted by partners, distributors, or ship-to accounts to get ship and debit incentives. Review the key fields on a rebate claim record to settle claim payouts.

- Sales Price Per Unit: The price at which you sell a product to a partner.
- Claim Amount: The amount that the partner claims.
- Calculated Amount: The calculated claim amount. The preconfigured Calculate Payouts for Ship and Debit Rebate Claim and Claim Aggregate flow calculates and updates the Calculated Amount values. The Calculated Amount value is calculated as (Sales Price Per Unit - Reference Price Per Unit) \* Quantity. The sales price per unit and the reference price per unit values considered in the calculations are specified in the associated special pricing terms and benefits. The quantity considered in the calculation is specified in the rebate claim.
- Total Adjustment Amount: The sum of the Adjustment Amount values of the Rebate Claim Adjustment records associated with a rebate claim. This amount can be a positive or a negative value.
- Approved Amount: The approved claim amount. The Approved Amount value is calculated as Calculated Amount + Total Adjustment Amount. The approved amount is recalculated and updated each time you change the processing status of the rebate claim from any processing status to the Approved processing status.

## View Aggregated Claim Quantity and Amount

Rebate Member Claim Aggregate records capture the aggregated amount and quantity that’s claimed by a rebate program member for a product. Review the key fields on a rebate member claim aggregate record.

- Total Claimed Amount: The total amount that's already claimed. The Total Claimed Amount value for a rebate member claim aggregate is calculated based on the rebate claims associated with the rebate member claim aggregate. Here’s how the Total Claimed Amount is calculated: (Approved Amount values in rebate claims with the Approved processing status) + (Calculated Amount values in rebate claims with the System Processed processing status).
- Total Claimed Quantity: The total product quantity that's already claimed. Total Claimed Quantity is the sum of the Quantity values in the approved rebate claims associated with the rebate member claim aggregate.

The Rebate Claims related list for a Rebate Member Claim Aggregate record shows the rebate claims that were considered to calculate the Total Claimed Amount and Total Claimed Quantity.