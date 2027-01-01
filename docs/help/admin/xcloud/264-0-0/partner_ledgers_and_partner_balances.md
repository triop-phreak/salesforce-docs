---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95afa67c86f3d39d586e10e649b1cd15c11b01d400a59fa82d4aa81da02d28d
title: Create Partner Ledgers and Update Partner Balances Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/partner_ledgers_and_partner_balances.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.partner_ledgers_and_partner_balances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 254e9c38fb2c9e5241ac079ab1465ae3873dfbbc84409c28a90709a5a5d9e51a
description: The Create Partner Ledgers and Update Partner Balances Data Processing Engine definition template creates partner ledgers and updates partner balances based on the processed partner transactions.
products:
  - Loyalty Management
release: "264"
---
# Create Partner Ledgers and Update Partner Balances Definition

The Create Partner Ledgers and Update Partner Balances Data Processing Engine definition template creates partner ledgers and updates partner balances based on the processed partner transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

The definition aggregates and updates partner balances for processed partner transactions for the prepaid or postpaid billing types. For the first run, the definition considers all existing processed partner transactions. The subsequent runs consider only the processed transaction journals that are created after the previous run. These transaction journal types are included in the definition:

- Accrual
- Redemption
- Accrual Reversal
- Redemption Reversal

## Input Variables

The Data Processing Engine definition is run based on these input variables:After the processing, the definition output includes:

- Loyalty Program Name: The loyalty program for which the definition is run. This variable considers partner transactions that belong to the specified loyalty program.
- Run Date and Time: The date and time when the job processes the partner transactions. This variable filters Loyalty Ledger records that are created between the previous run and the current run. The definition updates the Last Processed Date and Time field on the Loyalty Program Partner record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note In a flow, use `$Flow.InterviewStartTime` as the value for the Run Date and Time input variable. The flow interview start time is the date and time when the flow is run. Salesforce recommends not using dates from the future or the past to ensure that the subsequent runs don’t miss processing any ledgers.

After the processing, the definition output includes:

- Loyalty Program Partner Ledgers
- Loyalty Program Partner

The definition creates unique ledger records for each partner based on the processed transaction journal types and the transaction date. For prepaid billing, when points are deducted from multiple packs, unique ledger records are created. But each ledger deducts points from one pack. Partner balances are calculated only after processing the transactions and associating the ledgers.

If you run the definition daily to process all the four types of transactions, then seven ledgers are created.

The transaction amount and the accrual conversion factor determine the number of points that are used by the associated partner for the transaction. The transaction amount and the redemption conversion factor determine the number of points to add to the associated partner’s credited points.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The definition processes transactions for a partner with one pack that members can use to accrue and redeem points. Multiple transactions are reversed daily for both redemptions and accruals. The definition runs daily. Here’s the breakdown of the ledgers created daily for the partner:

 
| Ledger Type | What it Does |
| --- | --- |
| Debit | Calculates points to debit from the partner’s points balance and to add to the debited points for the Accrual type partner transactions. |
| Debit Cancellation | Calculates and adds points to the partner’s credited points for the Accrual Reversal type partner transactions. |
| Credit | Calculates points to add to the partner’s credited points for the Accrual Reversal type partner transactions. |
| Credit Cancellation | Calculates points to remove from the partner’s credited points for the Redemption Reversal type partner transactions. |

## Partner Balances

After the ledgers are created for a partner, based on the value of the ledgers and the ledger type, the various balances, such as points balance, debited points, and credited points, of the partner that uses prepaid billing are updated. For the partner that uses postpaid billing, the postpaid bill amount is updated. The criteria for the definition includes transaction journals of these attributes:

- An associated loyalty program
- An associated loyalty program partner
- A billing type—prepaid or postpaid
- A transaction journal type—Accrual, Redemption, Accrual Reversal, or Redemption Reversal
- A specified transaction amount
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note The transaction amount and the accrual conversion factor determine the points that are used by the associated partner for the transaction. The transaction amount and the redemption conversion factor determine the points to add to the associated partner’s credited points.

## Run the Definition

Review the Create Partner Ledgers and Update Partner Balance Data Processing Engine definition, copy and customize the definition to your requirements, and then activate the definition.

Run the definition in a flow and ensure that the definition processes Transaction Journal records that are in the Processed status. For prepaid billing or postpaid billing, partner balances are calculated only after the transactions are processed and the ledgers are associated with the transactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can add the definition at the end of a flow that processes transaction journals and credits or debits points to members.