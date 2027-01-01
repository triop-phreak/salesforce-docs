---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07794f1525fd0fa9d91ef6925efe648a0b62cb4454159b0eff9e7451e66dc6f2
title: Understand Scrap and Return Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_scrap_return_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_scrap_return_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5449eaa2b5e49020cbf5adb9302d2978b3a07b4df6498de88e93c2adacf22494
description: "Stock Rotation supports two distinct handling methods for unsold inventory: Return and Scrap. Each method follows a unique technical path to ensure financial accuracy and inventory reconciliation."
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Understand Scrap and Return Methods

Stock Rotation supports two distinct handling methods for unsold inventory: Return and Scrap. Each method follows a unique technical path to ensure financial accuracy and inventory reconciliation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled</td></tr></tbody></table>

  
| feature | Return Method | scrap methos |
| --- | --- | --- |
| Physical Handling | Goods are shipped back to the manufacturer or a designated warehouse. | Goods are destroyed or disposed of at the partner's location. |
| Primary Trigger | Based on Return Authorization or physical receipt of goods. | Based on "Proof of Scrap" submitted by the partner. |
| Financial Output | Generates a **Rebate Claim** for credit issuance. | Generates a **Rebate Claim** AND a **Debit Ledger**. |
| Inventory Impact | Inventory is adjusted via the return shipment process. | Inventory is adjusted automatically by the Debit Ledger to reflect the scrapped quantity. |

When the Scrap method is selected and a claim is generated, the system performs a specific automated sequence to maintain data integrity:

- Claim Generation: The system creates a Rebate Claim for the calculated payout amount.
- Ledger Creation: Simultaneously, the system generates a Debit Ledger record linked to the PUI.
- Reference Mapping: The Debit Ledger is linked to the original Stock Rotation Execution Item record using the Transaction Reference field.
- Quantity Adjustment: This ledger signals the system to "debit" or reduce the quantity from the partner's unsold stock, ensuring they cannot claim the same items again in a future cycle.