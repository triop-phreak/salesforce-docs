---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d034714d905a251474e88da099a48907535118ef3f8ff422deace17580fde0
title: How Redemption Cancellations Are Processed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_how_redemption_cancellations_are_processed.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_redemption_cancellations_are_processed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ca7a7552606b62d973c385085a8723fb0a211a8ed2bd75a7e38d6ec140cd50
description: When you cancel a redemption, the member’s point balance is credited with the number of points initially redeemed. So, a corresponding credit-type ledger is created for the canceled redemption. At the same time, all debit ledger traces are removed from the Traceability Loyalty Ledger object.
products:
  - Loyalty Management
release: "264"
---
# How Redemption Cancellations Are Processed

When you cancel a redemption, the member’s point balance is credited with the number of points initially redeemed. So, a corresponding credit-type ledger is created for the canceled redemption. At the same time, all debit ledger traces are removed from the Traceability Loyalty Ledger object.

## Considerations

- After you enable traceability for fixed-duration currencies, the original expiration date is automatically restored to points credited from canceled redemptions. This restoration happens even when the Add Expiration Date for Points Credited by Canceled Redemptions setting is disabled.
- When only Point Tracing for Fixed Duration Currencies is enabled, redemption transactions can’t be canceled if points credited by at least the threshold number of associated ledgers haven’t expired. By default, the threshold is 1,500. So, you can cancel a transaction with 1,600 ledgers if points credited by 300 of those ledgers have expired. However, you can't cancel a transaction with 1,600 ledgers if points credited by only 50 of those ledgers have expired.
- For traceable currencies, when you cancel a redemption after the points expiration date, no points are returned. A credit ledger and an expiry ledger are created to trace the expired points.
- If the member has a negative balance, the points that are credited back first settle the negative balance.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Adria Darby redeemed 500 points for a sweatshirt. A debit ledger, DL1, was created for this transaction. They now want to return the sweatshirt, which means 500 points must be credited. After the redemption cancellation is processed, a credit ledger, CL4, is created to return the points and balance the debit.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 100 | Member Points | Reward Points | 1/1/2025 |
| CL2 | Credit | TJ1 | 500 | Member Points | Bonus Points | 1/1/2025 |
| CL3 | Credit | TJ2 | 2000 | Member Points | Partner Points | 1/1/2025 |
| DL1 | Debit | TJ3 | 500 | Member Points | N/A | N/A |
| DL2 | Debit | TJ4 | 300 | Member Points | N/A | N/A |
| DL3 | Debit | TJ5 | 100 | Member Points | N/A | N/A |
| DL4 | Debit | TJ5 | 500 | Member Points | N/A | N/A |
| CL4 | Credit | TJ6 | 500 | Member Points | Partner Points | 1/1/2025 |

To balance the original redemption transaction, DL1, the program first removes all the DL1 debit ledgers and their associations. So, the DL1 record associated with CL3 is removed. Next, a new DL1 association is created with CL4, the ledger associated with redemption cancellation. The Action Type for this record is updated to Debit Cancellation to indicate the type of association.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL2 | CL3 | Debit | 100 | Member Points | Partner Points |
| DL2 | CL3 | Debit | 200 | Member Points | Partner Points |
| DL3 | CL1 | Credit Cancellation | 100 | Member Points | Partner Points |
| DL4 | CL2 | Credit Cancellation | 500 | Member Points | Partner Points |
| DL1 | CL4 | Debit Cancellation | 500 | Member Points | Partner Points |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Example: Cancel a Redemption When the Balance Is Negative

Adria Darby has a balance of -150 on the Base currency after an accrual cancellation.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL2 | N/A | DebitForArrears | 150 | Member Points | N/A |

Adria cancels a redemption of 150 points, and a credit ledger, CL2, credits 150 points back.

The credit settles the negative balance, so the Base balance returns to 0. A new Traceability Loyalty Ledger record with CreditForArrears action type is created.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL2 | CL2 | CreditForArrears | 150 | Member Points | N/A |