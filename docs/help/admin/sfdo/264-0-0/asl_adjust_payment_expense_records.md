---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56157f11f305700f6608785af9eb81f70ca99e215a186a1e7795075091a0fd9e
title: Adjustment Types for Payment and Expense Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_adjust_payment_expense_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3764bc97d00cbd50b530d9eea2df4c67e68064f75ee9876520ebabfcbb5052e9
description: Accounting Subledger assists you with adjustments by separating source records from transaction journal records. If the source record is updated, we generate new transaction journal records accordingly.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Adjustment Types for Payment and Expense Records

Accounting Subledger assists you with adjustments by separating source records from transaction journal records. If the source record is updated, we generate new transaction journal records accordingly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS"><caption>REQUIRED EDITIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

Sometimes funds arrive by chunks over long periods of time. Sometimes they're promised but don't come at all. And sometimes, we make simple errors such as inadvertently swapping two digits.

The integrity of accounting data is critical. Although ideally, this data remains permanent after it's created, it occasionally requires adjustments. We recommend these approaches for specific adjustment scenarios.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note

There is no Payment object in Salesforce. In the One-Object Model, payments are represented by the primary object. In all other models, payments are represented by the secondary object. See [Object Models for Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_object_models.htm&release=264.0.0&type=5 "Accounting sets enable you to specify which objects and fields store your source data and how to generate transaction journal records from it. It's a flexible approach that lets you map your financial data model to a logical data model, supporting from one to four objects, including the Fund Account object. Each accounting set represents a set of financial data, such as revenue from gifts or expenses from fees.").

- **[Scheduled Payment Changes](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    If you use the four-object model for accrual accounting, we recommend that the total of the secondary object's amounts remain equal to or less than the primary object's amount. If you change either one, update the other to match.
- **[Adjustments to Records Marked as Paid](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    If a record is marked as paid and later determined to be incorrect, an adjustment is in order.
- **[Refunds](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    Refunds are like other paid transactions, except that you enter them as a negative amount, and mark them as paid.
- **[Write-Off Payments](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    Write-offs are standard in accrual accounting, which recognizes gift revenue when the gift is committed. Completing a write-off maintains the promised revenue amount, while acknowledging that it won't become available.
- **[Differences Between Write-Offs and Refunds](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    Write-offs are for pledged amounts that you haven't received yet, and refunds are for completed payments that you want to reverse and return to the donor.
- **[Negative Payment or Expense Amounts (Reversals)](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5)**  
    Because you can't easily delete transaction journal records, Accounting Subledger uses negative payment or expense amounts to process refunds and reversals.

## Scheduled Payment Changes

If you use the four-object model for accrual accounting, we recommend that the total of the secondary object's amounts remain equal to or less than the primary object's amount. If you change either one, update the other to match.

If the sum of the secondary object's amounts exceeds the primary object's amount, Accounting Subledger generates transaction journal records only up to the primary object's amount.

## Adjustments to Records Marked as Paid

If a record is marked as paid and later determined to be incorrect, an adjustment is in order.

While you can change records at any time (for example, to correct errors made during entry), we recommend that you only do so when necessary. Before making any changes, confirm with your accounting teams that adjustments are allowed.

Transaction journal records are immutable, so, to make a correction, Accounting Subledger creates adjustment transaction journal records.

### Amount Corrections

If there's a mistake in the payment amount, edit the record and then save your changes. For amount increases, decreases, or adjustments, we create delta amounts to account for the difference. For significant changes, such as a change to payment dates or funds, or if a payment is refunded, we reverse the record, and then create another record with the revised values.

If you’re using a three- or four-object accounting set, it can allow multiple fund account allocations, each with their own amount. When you change the related parent amount, we don’t automatically update allocations. Therefore, review each child amount and adjust them as needed so that they add up to the parent amount.

- The total amount of allocation type records under a parent record must equal the same amount as the parent record.
- In a four-object model, the sum of the secondary object payment or expense type records' amounts must equal the overall amount on the primary object's record.

### Payment Status Changes

If a record is marked as paid or written off in error, edit the appropriate mapped field on the source record, and then save your changes. This correction creates corresponding reversal transaction journal records.

### Payment Date Changes

To correct a payment date, edit the mapped field on the source record, and then save your changes. This correction creates one set of transaction journal records to reverse the existing transaction journal records, and one with the new payment date.

## Refunds

Refunds are like other paid transactions, except that you enter them as a negative amount, and mark them as paid.

Choose the allocations that the refund comes from and whether it's part of an existing set of records. For example, a refund, full or partial, can apply to a multiple-payment gift or to an entire payment.

To reverse a record that's marked as paid, generate a refund by creating another record with a negative amount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note In these instructions, the Amount, Payment is Paid, Payment Paid Date, and Payment Method field names refer to the accounting set's fields. They don't refer to the fields on your source records that you mapped to the accounting set's fields. When following these instructions, update the values in your corresponding source fields. For example, if the source field mapped to Payment Paid Date is called Payment Date, update the Payment Date field in step 3.

1. Create a new payment or expense record.
2. Enter the refund **Amount** as a negative number. For example, enter \-200 for a US$200 refund.
3. Select **Payment is Paid**.
4. Enter the date on which the refund was processed in **Payment Paid Date**.
5. Enter the method that was used to issue the refund in **Payment Method**.
6. Save your changes.

Refunds generate the same transaction journal records as regular payments and expenses. Therefore, if the record still exists with the original amount, Salesforce also creates a debit entry in the receivables account. To avoid that, reduce the amount on the source record by the refund amount after you created the refund payment. For example, you have an opportunity amount of $100, and a donor makes a $100 donation. They later want a refund on the donation that you already marked as paid. If you create a $100 refund on the opportunity, also reduce the opportunity amount to $0 so that we don't create an entry in the receivables account.

If applicable, you can also write off a payment so that the original payment is reversed.

## Write-Off Payments

Write-offs are standard in accrual accounting, which recognizes gift revenue when the gift is committed. Completing a write-off maintains the promised revenue amount, while acknowledging that it won't become available.

Occasionally you receive notice that a donor can't fulfill their pledge and won't send a payment. To write off a payment, follow the same steps for receiving a payment, except select Written Off instead of Paid on the source record. You don't have to set a payment method.

Accounting Subledger generates transaction journal records after a write-off just as it would for a payment that's marked as paid. However, the transaction and payment types of transaction journal records are marked as written off, indicating that the revenue wasn't received.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note In Accounting Subledger, a payment that's written off isn't the same as a refund. Write-offs and refunds adjust accounting data by crediting and debiting different funds. See [Adjustment Types for Payment and Expense Records](https://help.salesforce.com/s/articleView?id=sfdo.asl_adjust_payment_expense_records.htm&release=264.0.0&type=5 "Accounting Subledger assists you with adjustments by separating source records from transaction journal records. If the source record is updated, we generate new transaction journal records accordingly.").

## Differences Between Write-Offs and Refunds

Write-offs are for pledged amounts that you haven't received yet, and refunds are for completed payments that you want to reverse and return to the donor.

You can use refunds to enter negative payments that aren’t associated with a specific donation. For example, create a refund for a payment processed in a different period, or to track a payment that wasn’t initially entered in Salesforce.

Accounting Subledger creates transaction journal records differently depending on which adjustment you make.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5060e362">Type of Adjustment</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5060e364">Number of Transaction Journal Records Created</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5060e366">Type of Transaction Journal Record Created</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5060e368">Account Where Transaction Journal Records Are Created</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Type of Adjustment" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d5060e362 ">Write-off</td>
              <td data-label="Number of Transaction Journal Records Created" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d5060e364 ">Two*</td>
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Credit</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Default Accrued Account Code</td>
            </tr>
            <tr class="">
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Debit</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Default Write Off Account Code</td>
            </tr>
            <tr class="">
              <td data-label="Type of Adjustment" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d5060e362 ">Refund</td>
              <td data-label="Number of Transaction Journal Records Created" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d5060e364 ">Four</td>
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Credit for the initial payment</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Payment Method</td>
            </tr>
            <tr class="">
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Debit for the initial payment</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Fund Name</td>
            </tr>
            <tr class="">
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Credit for the refunded payment</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Payment Method</td>
            </tr>
            <tr class="">
              <td data-label="Type of Transaction Journal Record Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e366 ">Debit for the refunded payment</td>
              <td data-label="Account Where Transaction Journal Records Are Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d5060e368 ">Default Accrued Account Code</td>
            </tr>
          </tbody>
        </table>

\* If you already received payments and only want to write off some of them, Accounting Subledger still creates transaction journal records for those payments like it does for refunds.

## Negative Payment or Expense Amounts (Reversals)

Because you can't easily delete transaction journal records, Accounting Subledger uses negative payment or expense amounts to process refunds and reversals.

The debit and credit amounts are reversed. For example, Salesforce posts debits in the original fund and credits in the cash fund. See [Accounting Subledger Terminology](https://help.salesforce.com/s/articleView?id=sfdo.asl_terminology.htm&release=264.0.0&type=5 "Accounting concepts are sometimes unfamiliar to Salesforce users, and vice versa. Let's review some essential terms used in Accounting Subledger.").

You can use negative payments to refund a record that wasn't initially entered in Salesforce, even if it exceeds the original amount on the source record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note The original source record (if any) remains marked as paid.

For example, you enter a record for US$100 cash to be directed to your general fund. When you run Accounting Subledger, it generates a debit transaction journal record of $100 in the cash account and a $100 credit transaction journal record in the general fund.

The next day, a team member deletes the record after realizing that the $100 payment was meant for another department that uses a different system. We don't delete the generated transaction journal records, and you now likely want to reverse them.

To create reversals and cancel the original transaction before the team member deleted the primary object record:

1. Change the amounts on the primary and related object records to $0.
    
    This change directs Accounting Subledger to create reversal records for any existing transaction journal records.
2. Wait until the Accounting Subledger job runs.
3. Verify that the job created reversal transaction journal records accurately.
4. Delete the primary object record and any related records.