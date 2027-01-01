---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c67b36138ae8e1fe1b66a1a6b4957a5cf57c1529bfb114a39662b3b384122f7e
title: Partner Ledgers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/partner_ledgers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.partner_ledgers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3451bb7c1918dae80a1bb6bdae5078fe508d38dde41de68a0fad881c31dd605b
description: Partner transactions generate Loyalty Program Partner Ledger records. For prepaid billing, the ledger debits points from the partner's points balance or adds points to the partner's credited points. For postpaid billing, the ledger debits the amount from the partner's balance or adds the amount to the partner's bill amount.
products:
  - Loyalty Management
release: "264"
---
# Partner Ledgers

Partner transactions generate Loyalty Program Partner Ledger records. For prepaid billing, the ledger debits points from the partner's points balance or adds points to the partner's credited points. For postpaid billing, the ledger debits the amount from the partner's balance or adds the amount to the partner's bill amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

Based on the transaction type, these ledger types are created:

- Debit
- Credit
- Debit Cancellation
- Credit Cancellation

Loyalty Program Partner Ledger records are read-only and can’t be created by users. When the Create Partner Ledgers and Update Partner Balances Data Processing Engine definition is run, partner ledgers are created and partner balances are updated.

## Debit Ledger

These ledgers are generated for partner transactions that debit points or amount to partners. For prepaid billing, the ledger debits points from a partner’s points balance. For postpaid billing, the ledger adds debit to the bill amount, increasing the bill amount.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member is awarded 10 reward points for a purchase. The accrual conversion factor for reward points is 0.5. A partner has 15 points remaining in the earliest pack. The partner’s points balance is 600 and the debited points is 50.

If the member uses prepaid billing, when the member’s transaction is processed, a new Loyalty Program Partner Ledger record of the type Debit worth 5 points is created. After the ledger is processed:

- Debited points change from 50 to 55.
- Points balance changes from 600 to 595.
- Remaining points in the pack change from 15 to 10.

If the member uses postpaid billing, the bill amount increases by an equivalent of 5 partner points.

## Credit Ledger

These ledgers are generated for partner transactions that debit points or amount from members. For prepaid billing, the credited points are added to the points balance. For postpaid billing, the ledger adds credit to the bill amount, decreasing the bill amount.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member redeems 10 reward points for a purchase. The redemption conversion factor for reward points is 1. The member redeems 250 points by purchasing partner products.

When the member’s transaction is processed, a new Loyalty Program Partner Ledger record of the type Credit worth 10 points is created. After the ledger is processed, for prepaid billing, the partner's credited points change from 250 to 260. For postpaid billing, a credit of 260 is added to the bill amount.

## Debit Cancellation Ledger

These ledgers are generated for canceled partner transactions that credited points to members. For prepaid billing, the ledger adds points to the partner’s credit. For postpaid billing, the ledger adds credit to the bill amount.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member, after making a purchase, cancels the partner transaction. The member accrued 10 Reward Points for the transaction. The accrual conversion factor for the Rewards Points is 0.5. The partner is credited 260 points before the transaction is canceled.

When the transaction is canceled, a new Loyalty Program Partner Ledger record of the type Debit Cancellation worth 5 points is created. After the ledger is processed, the partner's credit points or bill amount increases to 265.

## Credit Cancellation Ledger

These ledgers are generated for canceled partner transactions that deduct points from the partner’s credited points.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A member cancels a partner transaction for which the member redeemed 10 Reward Points. The redemption conversion factor for the Rewards Points is 1. The partner’s credited points before canceling the transaction was 265. A member cancels the partner transaction after making a purchase. The member accrued 10 reward points for this transaction. The accrual conversion factor for the reward points is 0.5. The partner is credited 260 points before the transaction is canceled.

When the transaction is canceled, a new Loyalty Program Partner Ledger record of the type Credit Cancellation worth 10 points is created. After the ledger is processed, the partner’s credit points reduce to 255. For postpaid billing, equivalent points are added to the bill amount.