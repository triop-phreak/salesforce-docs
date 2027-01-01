---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c280927ebb06b05ff2cc3daa24636d1d8d2dff48652f7636e9c6dac7dc2c8e4
title: How Currency Subtypes Are Debited
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_currency_subtype_debit_sequences.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_currency_subtype_debit_sequences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaadb891f2f03e5b2aceb45fa2f182432f57c66b7802d6be3c4c3cb7263b1e5c
description: Use the Debit Points action in a loyalty program process or flow to debit member points. To process redemption transactions, define the sequence in which currency subtypes are used.
products:
  - Loyalty Management
release: "264"
---
# How Currency Subtypes Are Debited

Use the Debit Points action in a loyalty program process or flow to debit member points. To process redemption transactions, define the sequence in which currency subtypes are used.

## Considerations

- When asynchronous tracing is used, Loyalty Management creates a traceability record with the Pending status for each debit. When you run the Map Expiry Ledgers to Credit Ledgers for Traceable Currencies invocable action, trace records are created and the status of the pending record is updated.
- Debit Points Invocable action considerations:
    - When you use the Debit Points flow invocable action, you can specify only one currency subtype. After points from the currency subtype are completely consumed, points are consumed from other currency subtypes.
- Process action considerations:
    - In the Debit Points action, the debit sequence of currency subtype defaults to Any. Retain Any in the debit sequence to deduct points from credit ledgers with any currency subtype.
    - When using the Debit Points process action, you can specify the sequence in which points are consumed.
    - To restrict the debit sequence to a particular set of currency subtypes, select the currency subtypes and deselect the Select any subtype checkbox.
    - If the currency name is a resource, the currency subtype defaults to Any. To select a fixed-value currency subtype, first select Fixed Value in the Currency Name field, and then select the currency.
- When negative points are enabled, if the number of points in the debit ledgers exceed the points available in source accrual transactions, a Traceability Loyalty Ledger record with the DebitWithArrears action type is created. After a credit transaction occurs and the points are traced, the status of the Traceability Loyalty Ledger changes to CreditForArrears. In such cases, an earlier dated redemption transaction debits points from a later dated accrual transaction.
- A debit transaction can result in a negative points balance for a member only if the currency allows negative balances and the currency subtype sequence in the Debit Points action includes Any. If the sequence doesn't include Any, the debit can't exceed the points available in the subtypes that the sequence lists.
- Any credit transaction settles a negative balance, whether the credit is for a currency subtype or for Base.

## Debit Order

For fixed-duration expiration currencies, here’s the order in which points are consumed:

- Sequence: Captured in the Debit Points process action.
- Expiry Date: Captured in the Loyalty Ledger record.
- Usage Priority: Captured in the Loyalty Program Currency Subtype record.
- Created Date: Captured in the Loyalty Program Currency Subtype record.

For activity-based expiration currencies, here’s the order in which points are consumed:

- Sequence: Captured in the Debit Points process action.
- Usage Priority: Captured in the Loyalty Program Currency Subtype record.
- Created Date: Captured in the Loyalty Program Currency Subtype record.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Example

In the redemption process, Mary defines a currency subtype debit sequence in the Debit Points action: Reward Points, Bonus Points, and Any.

Adria Darby redeems 500 points to buy a sweatshirt. A redemption transaction journal is processed, and a debit ledger is created for the 500 points.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 100 | Reward Points | Benefit Points | 1/1/2025 |
| CL2 | Credit | TJ1 | 500 | Bonus Points | N/A | 1/1/2025 |
| CL3 | Credit | TJ2 | 2000 | Partner Points | Benefit Points | 1/1/2025 |
| DL1 | Debit | TJ3 | 500 | N/A | N/A | N/A |

A related record for the debit ledger, DL1, is created in the Traceability Loyalty Ledger object. The Debit Points action first debits points from CL1. However, CL1 has only 100 points, so the remaining 400 points are debited from CL2. In this scenario, one debit ledger consumes points from two credit ledgers based on the sequence of the currency subtypes defined in the Debit Points action. So, D1 is associated with CL1 and CL2.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL1 | Debit | 100 | Member Points | Reward Points |
| DL1 | CL2 | Debit | 400 | Member Points | Bonus Points |

Adria now wants to purchase a pair of socks. They redeem 300 points for the purchase. A new debit ledger, DL2, is created for this transaction. 

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 100 | Member Points | Reward Points | 1/1/2025 |
| CL2 | Credit | TJ1 | 500 | Member Points | Bonus Points | 1/1/2025 |
| CL3 | Credit | TJ2 | 2000 | Member Points | Partner Points | 1/1/2025 |
| DL1 | Debit | TJ3 | 500 | Member Points | N/A | N/A |
| DL2 | Debit | TJ4 | 300 | Member Points | N/A | N/A |

Similarly, a related debit record is created in the Traceability Loyalty Ledger object. DL2 first consumes 100 points from CL2 and the remaining 200 points from CL3.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL1 | Debit | 100 | Member Points | Reward Points |
| DL1 | CL2 | Debit | 400 | Member Points | Bonus Points |
| DL2 | CL2 | Debit | 100 | Member Points | Bonus Points |
| DL2 | CL3 | Debit | 200 | Member Points | Partner Points |

CL2 is also associated with DL1 and DL2. DL1 and DL2 have associations with multiple credit ledgers. In this way, debit and credit ledgers have a many-to-many relationship. 

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Example: Debit Points With Insufficient Balance When Negative Points Are Enabled

Adria Darby has 100 Reward Points, which is a currency subtype of Member Points. The currency allows negative balances, and Adria's tier has a negative limit of up to 50 points. In the Debit Points action, the debit sequence is Reward Points and Any.

Adria redeems 150 points, and a debit ledger, DL1, is created. DL1 debits the 100 Reward Points. Adria doesn't have the other 50 points. The sequence includes Any, so the 50 points become a negative balance of -50.

     
| Debit Ledger ID | Credit Ledger ID | Action Type | Points | Currency | Currency Subtype |
| --- | --- | --- | --- | --- | --- |
| DL1 | CL1 | Debit | 100 | Member Points | Reward Points |
| DL1 | N/A | DebitWithArrears | 50 | Member Points | N/A |