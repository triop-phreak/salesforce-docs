---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 810a142c678a19e6db38e7232e7c98a9b15238d9917e1ab096efdd2690678b26
title: Cancel an Accrual Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cancel_an_accrual_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cancel_an_accrual_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0446a3254afca976a84fec0c507cc07f80fd066b1a1bc8110a90b9b1ffcbfbfd
description: You can cancel an accrual transaction for various reasons such as a product return, an order cancellation, and when a member requests to cancel an accrual. After you reverse an accrual transaction, the points that were credited to the member for the transaction are debited from the member’s points balance.
products:
  - Loyalty Management
release: "264"
---
# Cancel an Accrual Transaction

You can cancel an accrual transaction for various reasons such as a product return, an order cancellation, and when a member requests to cancel an accrual. After you reverse an accrual transaction, the points that were credited to the member for the transaction are debited from the member’s points balance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Before admins set up automated processes to cancel transactions or service reps start managing customer queries related to transaction cancellation, make sure these prerequisites are available in the org. See [Prerequisites for Managing Member Transactions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_journal_prerequisities.htm&language=en_US).

You can only cancel the transaction journals whose status is Processed and that have Loyalty Ledger records associated with it. If you either delete or archive Loyalty Ledger records, you can't reverse the associated transaction journals.

1. Select a Loyalty Program.
2. On the Setup tab, click **Transaction Journals**.
3. Select a transaction journal with accrued points that you want to cancel, and then click **Reverse Transaction**.
4. Select the category to reverse the transactions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note The default category is Product Returned, Order Canceled, and Accrual Cancellation Requested by Member. However, you can add new values to the category to cancel the transactions.
5. Enter any comments for this accrual cancellation.
6. Click **Reverse Journal**.

After the transaction is reversed, an Accrual Reversal type transaction journal is created. The Accrual Reversal type transaction journal debits the points that were credited to the member by the reversed transaction. After the points are debited, the member’s points balance is automatically updated.