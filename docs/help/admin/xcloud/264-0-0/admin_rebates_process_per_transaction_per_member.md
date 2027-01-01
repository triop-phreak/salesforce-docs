---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25c00777844043966c6d2d76ef6fa42ea9dd6e0a9f603d97c27b041330a57c31
title: Process Per Transaction Per Member (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_process_per_transaction_per_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_process_per_transaction_per_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e593bf8a9b63b6967522edad3ffc8f64072ed624873125f75a780c61be47ead
description: This example shows how you how you can use the Process Per Transaction using Member template to process each transaction record of a member and generate a payout amount for that transaction.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Process Per Transaction Per Member (Example)

This example shows how you how you can use the Process Per Transaction using Member template to process each transaction record of a member and generate a payout amount for that transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Transaction Journal Records

Acme is a member of a rebate program. Here are sample Transaction Journal records for January 2021:

     
| Member | Activity Date | Product | Product Unit Price | Transaction Quantity | Transaction Amount |
| --- | --- | --- | --- | --- | --- |
| Acme | 02 Jan 2021 | Radius | $50 | 10 | $500 |
| Acme | 03 Jan 2021 | Spectra | $60 | 10 | $600 |
| Acme | 12 Jan 2021 | Radius | $50 | 50 | $2500 |
| Acme | 26 Jan 2021 | Compass | $100 | 40 | $4000 |

## Rebate Program Rules

The rebate program offers a fixed amount rebate type. The program has 12 monthly payout periods. Each transaction is offered a rebate type of fixed payout amount of $10 rebate per unit. No benefit tiers are associated with the rebate type because all transactions get the $10 rebate per unit, irrespective of the product type, total transaction quantity, and total transaction amount.

The program manager defines the eligibility criteria for the rebate type to include transactions for all products except Spectra.

## Data Processing Engine

Transaction Journal records for a payout period are filtered but no aggregation is applied. Transactions for Spectra aren’t considered for payout calculation. For each member, a single record is created in the Rebate Member Product Aggregate object for each eligible transaction.

## Aggregate Data

These sample records are created in the Rebate Member Product Aggregate object for January 2021.

    
| Member | Payout Period | Product | Total Transaction Quantity | Total Transaction Amount |
| --- | --- | --- | --- | --- |
| Acme | Jan FY21 | Radius | 10 | $500 |
| Acme | Jan FY21 | Radius | 50 | $2500 |
| Acme | Jan FY21 | Compass | 40 | $4000 |

These values update whenever the scheduled flow runs. The flow triggers the data processing engine definition. Values on the payout calculation date for Jan FY21 are used to update the final payout amounts in the Member Payout object.

## Final Payouts

Based on the rebate type definition, Acme receives payouts for each transaction separately.

- For the first transaction, the payout is $100 ($10 per unit for 10 units).
- For the second transaction, the payout is $500 ($10 per unit for 50 units).
- For the third transaction, the payout is $400 ($10 per unit for 40 units).