---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7359375841caa8f4312d7c23c068c76d9750faadce3ddba049477b26f4638ff8
title: PaymentCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentcredit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c43a2c60c32a527bf51b57aaea1208f166da96bc9b408b2974c7bef3bfc7b0
products:
  - Salesforce Platform
---
# PaymentCredit

Tracks the amount of money returned to the customer. The return can be a store credit, a gift card, or another type of credit. It's linked to the original payment record and includes the total credit amount issued.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce or D2C Commerce license is enabled. Users require the PaymentCredit and PaymentPlatform permission sets.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The account of the customer who made the payment.

This field is a relationship field.

This is a required field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** The amount to be credited.

This is a required field.

### Balance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Balance of payment credits (`NetApplied - TotalCredit TransactionAmount - TotalCredit PendingTransactionAmount`).

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Provide additional details about the payment credit transaction.

### CreditMemoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the credit memo associated with the payment credit.

This field is a relationship field.
- **Relationship name:** CreditMemo
- **Relationship type:** relationship
- **Refers to:** [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html)

### CreditType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Credit types available.

This is a dynamic picklist that the user can define.
- **Possible values:**
  - **Credit** — Credit
  - **Gift Card** — Gift Card
  - **Gift Certificate** — Gift Certificate

### CreditTypeCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** A static enum showing the credit category type.

Possible value is:
- **Possible values:**
  - **Credit** — Credit

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Effective date of the payment credit.

### NetApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total of all credit amounts apllied for this payment credit (`TotalCreditApplied - TotalCreditUnapplied`).

### OrderPaymentSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the order payment summary.

This field is a relationship field.
- **Relationship name:** OrderPaymentSummary
- **Relationship type:** relationship
- **Refers to:** [OrderPaymentSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderpaymentsummary.html)

### PaymentCreditNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the payment credit record. This field is automatically generated.

Example: `PC-{000000000}`.

### PaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the payment associated with the payment credit.

This field is a relationship field.
- **Relationship name:** Payment
- **Relationship type:** relationship
- **Refers to:** [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html)

### ReturnOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the return order associated with the payment credit.

This field is a relationship field.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### TotalApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of all applied amounts from the payment credit line payment.

### TotalCreditPendingTxnAmt

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of pending payment credits.

### TotalCreditTxnAmt

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of processed payment credits.

### TotalUnapplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of all the unapplied amounts from the payment credit line payment.

