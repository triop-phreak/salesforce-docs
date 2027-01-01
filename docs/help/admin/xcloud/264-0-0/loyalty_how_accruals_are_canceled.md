---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5aa2146421d173a26e08ec9bb7ad507d9ade78125bd07e247a3232a7815b77
title: How Accrual Cancellations Are Processed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_how_accruals_are_canceled.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_accruals_are_canceled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e16f991cb99b6a5dd6068df7a48d1b322fe34748cc8aa5b3e12c16b8dbc8c5ea
description: When an accrual transaction is canceled, the member’s balance must be debited with the points they accrued. So, accrual transactions are canceled only if there’s sufficient balance, including the negative point balance.
products:
  - Loyalty Management
release: "264"
---
# How Accrual Cancellations Are Processed

When an accrual transaction is canceled, the member’s balance must be debited with the points they accrued. So, accrual transactions are canceled only if there’s sufficient balance, including the negative point balance.

## Considerations

- If you cancel an accrual transaction for a currency with synchronous tracing, the system automatically creates a debit ledger and creates related traceability associations in the Traceability Loyalty Ledger object.
- If you cancel an accrual transaction for a currency with asynchronous tracing, the system automatically creates pending trace records for any redemptions that consumed points from the canceled accrual.
- When only Point Tracing for Fixed Duration Currencies is enabled, accrual transactions can’t be canceled if points credited by at least the threshold number of associated ledgers haven’t expired. By default, the threshold is 1,500. So, you can cancel a transaction with 1,600 ledgers if points credited by 300 of those ledgers have expired. However, you can't cancel a transaction with 1,600 ledgers if points credited by only 50 of those ledgers have expired.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Adria Darby now wants to return the shoes. They received 100 Reward Points and 500 Bonus Points, and CL1 and CL2 were created for the purchase. The program creates a transaction journal containing two debit ledgers, DL3 and DL4, for 100 points and 500 points, respectively.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 100 | Member Points | Reward Points | 1/1/2025 |
| CL2 | Credit | TJ1 | 500 | Member Points | Bonus Points | 1/1/2025 |
| CL3 | Credit | TJ2 | 2000 | Member Points | Partner Points | 1/1/2025 |
| DL1 | Debit | TJ3 | 500 | Member Points | N/A | N/A |
| DL2 | Debit | TJ4 | 300 | Member Points | N/A | N/A |
| DL3 | Debit | TJ5 | 100 | Member Points | N/A | N/A |
| DL4 | Debit | TJ5 | 500 | Member Points | N/A | N/A |

The original accrual ledgers for this transaction, CL1 and CL2, are associated with two debit ledgers, DL1 and DL2. The program must remove previous trace associations with these credit ledgers, and create a redemption logic with existing accruals. Here’s what happens in the Traceability Loyalty Ledger object.

- DL1 and DL2 are now associated with CL3 because it has a balance of 1800 points.
- Previously, DL1 was split between CL1 and CL2. Now, because CL3 has sufficient balance for DL1, only one DL1 association is created for 500 points.
- Two debit records for the accrual cancellation, DL3 and DL4, are created and associated with the original credit ledgers, CL1 and CL2. The Action Type for this record is updated to Credit Cancellation to indicate the type of association.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL3 | Debit | 500 | Member Points | Partner Points |
| DL2 | CL3 | Debit | 100 | Member Points | Partner Points |
| DL2 | CL3 | Debit | 200 | Member Points | Partner Points |
| DL3 | CL1 | Credit Cancellation | 100 | Member Points | Partner Points |
| DL4 | CL2 | Credit Cancellation | 500 | Member Points | Partner Points |

Details of the member’s fixed-type non-qualifying points that are set to expire on a particular date are stored in the Loyalty Aggregated Point Expiration Ledger object. When an accrual is canceled, it reduces the number of points balance set to expire on the expiration date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Example: Cancel an Accrual When Balance Is Insufficient and Negative Points Are Enabled

Adria Darby has 100 Reward Points, which is a currency subtype of Member Points. The currency allows negative balances, and Adria's tier has a negative limit of at least 150 points.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 50 | Member Points | Reward Points | 1/20/2027 |
| CL2 | Credit | TJ2 | 150 | Member Points | Reward Points | 1/20/2027 |
| DL1 | Debit | TJ3 | 200 | Member Points | N/A | N/A |
| CL3 | Credit | TJ4 | 100 | Member Points | Reward Points | 1/30/2027 |

Here are the traceability ledger records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Currency subtype is inherited from credit ledgers and the Subtype Sequence is Any.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL1 | Debit | 50 | Member Points | Reward Points |
| DL1 | CL2 | Debit | 150 | Member Points | Reward Points |

Adria returns an item, and an accrual cancellation for 50 points is processed. A debit ledger, DL2, debits 50 points. Cancellation is independent of subtype. So the points can be deducted from any available subtype or base currency.

Adria then returns an earlier order that credited 150 Reward Points. Adria already redeemed most of those points. An accrual cancellation for 150 points is processed, and a debit ledger DL3 is created. DL3 debits the 50 remaining Reward Points. Adria doesn't have the other 100 points, so they become a negative balance of -100 on the Base currency.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL3 | Debit | 50 | Member Points | Reward Points |
| DL1 | CL3 | Debit | 50 | Member Points | Reward Points |
| DL2 | CL1 | CreditCancellation | 50 | Member Points | Reward Points |
| DL3 | CL2 | CreditCancellation | 150 | Member Points | Reward Points |
| DL1 | N/A | DebitWithArrears | 100 | Member Points | N/A |

If the negative balance exceeds the negative limit of Adria's tier, the cancellation will fail.