---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92be2f7ce012f63a324e6dc180a5d7745ce6f19532b0ca602fe3aaf2d072b48d
title: Manage and View Transaction Journals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_and_view_journals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_and_view_journals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4e1d7fb391ebb4110e03a3f6a50d24e576468f1344ee9120016d1a5f47ec5a
description: View transaction journals to track member activities, member behaviors, and make manual adjustments to points. Transactions happen when members accrue points, redeem points, adjust points manually, and reverse redemptions.
products:
  - Loyalty Management
release: "264"
---
# Manage and View Transaction Journals

View transaction journals to track member activities, member behaviors, and make manual adjustments to points. Transactions happen when members accrue points, redeem points, adjust points manually, and reverse redemptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

As an admin, you can view transaction journals and perform manual actions such as adjusting the points for member transactions or activities. You can also cancel accrued and redeemed transactions. You can perform bulk actions for up to 200 journal entries.

The member’s earned points are debited when an accrual transaction is reversed. The member’s earned points are credited when a redemption transaction is reversed.

The Loyalty App includes these key transaction objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45121e73">Loyalty Transaction Objects</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45121e76">What Does it Store?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Loyalty Transaction Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e73 ">Transaction Journal</td>

          <td data-label="What Does it Store?" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e76 ">All customer transactions in a loyalty program. The transactions can be accruals,
            redemptions, or adjustments.</td>

        </tr>
        <tr class="">
          <td data-label="Loyalty Transaction Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e73 ">Loyalty Ledger</td>

          <td data-label="What Does it Store?" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e76 ">
            <p>The details of every transaction:</p>
            <ul>
              <li>The transaction types performed by program members.</li>
              <li>Points accrued for each member that were processed in the Loyalty Ledger.</li>
              <li>The expiry date for each point.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Loyalty Transaction Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e73 ">Loyalty Member Currency</td>

          <td data-label="What Does it Store?" class="slds-cell-wrap" style="vertical-align:top;" headers="d45121e76 ">
            <p>Every detail of a member’s currency:</p>
            <ul>
              <li>A member's points balance</li>
              <li>Total points accrued</li>
              <li>Total points expired</li>
              <li>Total points redeemed</li>
              <li>Total points eligible for expiration</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Use the [Loyalty Accrual Transactions and Loyalty Redemption Transactions content blocks](https://help.salesforce.com/s/articleView?id=xcloud.content_block.htm&type=5&language=en_US) in Marketing Cloud Engagement to send personalized emails to members.

- **[Learn About Journal Types and Subtypes](https://help.salesforce.com/s/articleView?id=xcloud.journal_type_subtype.htm&release=264.0.0&type=5)**  
    Journal types and subtypes help categorize transaction journals. Specifying the journal type and subtype of a transaction journal helps you to design processes that process transaction journals based on their type and subtype. For example, you create transaction journals of the type Accrual and subtype Member Enrollment to credit points to members for joining a loyalty program. Now you can design a process to credit points to new members when the member’s transaction type is Accrual and subtype is Member Enrollment.
- **[Prerequisites for Managing Member Transactions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_journal_prerequisities.htm&release=264.0.0&type=5)**  
    You must complete certain prerequisites before you set up processes that involve managing points and transactions.
- **[Adjust Points for a Transaction Journal](https://help.salesforce.com/s/articleView?id=xcloud.adjust_points_for_a_transaction_journal.htm&release=264.0.0&type=5)**  
    Use Adjust Points to manually adjust a member's credited or debited points. The system makes these adjustments in real time.
- **[Adjust Points for Multiple Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.adjust_points_for_multiple_transaction_journals.htm&release=264.0.0&type=5)**  
    You can manually adjust points for multiple transaction journals for loyalty program members in real time.
- **[Cancel an Accrual Transaction](https://help.salesforce.com/s/articleView?id=xcloud.cancel_an_accrual_transaction.htm&release=264.0.0&type=5)**  
    You can cancel an accrual transaction for various reasons such as a product return, an order cancellation, and when a member requests to cancel an accrual. After you reverse an accrual transaction, the points that were credited to the member for the transaction are debited from the member’s points balance.
- **[Cancel a Redemption Transaction](https://help.salesforce.com/s/articleView?id=xcloud.cancel_multiple_redemption_transactions.htm&release=264.0.0&type=5)**  
    You can reverse a redemption transaction for various reasons, such as a product return, a canceled order, and when a member wants to cancel a redemption. After you reverse a redemption transaction, the points redeemed by the member are credited back to the member.
- **[Manage Transaction Journal and Loyalty Ledgers](https://help.salesforce.com/s/articleView?id=xcloud.transaction_journal_view.htm&release=264.0.0&type=5)**  
    Learn how to manage Transaction Journal and Loyalty Ledger records.