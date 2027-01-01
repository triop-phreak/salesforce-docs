---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 145dc8acf9aa435fc3d43fd4e934d66b12b40fbddbfc67df2b9100398b385a50
title: How Currency Subtypes Are Credited
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_how_currency_subtypes_are_credited.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_how_currency_subtypes_are_credited.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba59661b86f9f1e9cd5c066e9b15d56b70aaf0338fa5ad025bf799c42425f2a
description: Use the Credit Points action in a loyalty program process or flow to credit members with points for currency subtypes. Select the currency subtype associated with a traceable non-qualifying currency. When an accrual transaction journal is processed, the Credit Points action credits the member’s points balance. Track the details of the currency subtype and points credited in the related loyalty ledger.
products:
  - Loyalty Management
release: "264"
---
# How Currency Subtypes Are Credited

Use the Credit Points action in a loyalty program process or flow to credit members with points for currency subtypes. Select the currency subtype associated with a traceable non-qualifying currency. When an accrual transaction journal is processed, the Credit Points action credits the member’s points balance. Track the details of the currency subtype and points credited in the related loyalty ledger.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If the currency is Resource in the Credit Points action of a loyalty program process, the currency subtype also defaults to Resource. To select a fixed-value currency subtype, first select Fixed Value in the Currency Name field and then select the currency.

## Credits and Negative Balances

If a member's points balance is negative, any credit for Base or a currency subtype settles that balance first. For example, when a redemption is canceled, the credited points offset the negative balance first.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Mary sets up an accrual process in Promotion Setup. The process has three rules.

- The first rule credits Reward Points for purchases equal to the transaction amount.
- The second rule is associated with a promotion. Members who buy a promoted shoe, Super Kicks, get an additional 500 Bonus Points.
- The third rule is associated with a partner promotion. Cloud Kicks has partnered with GetFit Wellness Center, a popular fitness chain. Customers who sign up for a gym membership receive 2000 Partner Points.

Adria Darby, a program member, is looking for gym shoes. After noticing the promotion for Super Kicks, they decide to purchase a pair for US$100. They also come across the partner promotion and sign up for the gym membership. The program creates two transaction journals, one for the purchase of Super Kicks and the other for the gym membership. Here’s how Adria’s points balance currently looks.

 
| Currency | Existing Points Balance |
| --- | --- |
| Member Points | 21000 |

After the two transaction journals are processed, Adria receives 2600 points:

- 100 Reward Points for the shoe purchase
- 500 Bonus Points for purchasing a promoted product
- 2000 Partner Points for the gym membership sign-up

When the program processes the transaction journal, it also updates the member’s points balance.

 
| Currency | Existing Points Balance |
| --- | --- |
| Member Points | 23600 |

Here’s what you find in the related loyalty ledger of the two transaction journals. 

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| CL1 | Credit | TJ1 | 100 | Member Points | Reward Points | 1/1/2025 |
| CL2 | Credit | TJ1 | 500 | Member Points | Bonus Points | 1/1/2025 |
| CL3 | Credit | TJ2 | 2000 | Member Points | Partner Points | 1/1/2025 |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Example: Credit Points When the Balance Is Negative

Adria Darby has a balance of -50 on the Base currency. Here’s what you see in the loyalty ledger.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| DL1 | Debit | TJ1 | 50 | Member Points | N/A | N/A |

Here’s what you see in the traceability ledgers. A traceability ledger is created with the DebitWithArrears action type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Debit Ledger ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Credit Ledger ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Points</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency Subtype</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">DL1</td><td class="slds-cell-wrap" style="vertical-align:top;">N/A</td><td class="slds-cell-wrap" style="vertical-align:top;">DebitWithArrears</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">Member Points</td><td class="slds-cell-wrap" style="vertical-align:top;">N/A</td></tr></tbody></table>

Adria makes a purchase and earns 100 Bonus Points, which is a currency subtype of Member Points. A credit ledger, CL1, is created.

      
| Ledger ID | Type | TJ ID | Points | Loyalty Program Currency | Currency Subtype | Expiration Date |
| --- | --- | --- | --- | --- | --- | --- |
| DL1 | Debit | TJ1 | 50 | Member Points | N/A | N/A |
| CL1 | Credit | TJ2 | 100 | Member Points | Bonus Points | 1/1/2025 |

The credit settles the negative balance, so Adria's balance changes from -50 to 50. The action type of the Traceability Loyalty Ledger record changes to CreditForArrears, and inherits the currency subtype of the credit ledger.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Debit Ledger ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Credit Ledger ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Points</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency Subtype</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">DL1</td><td class="slds-cell-wrap" style="vertical-align:top;">CL1</td><td class="slds-cell-wrap" style="vertical-align:top;">CreditForArrears</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">Member Points</td><td class="slds-cell-wrap" style="vertical-align:top;">Bonus Points</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note A credit for the Base currency also settles a negative balance in the same way.