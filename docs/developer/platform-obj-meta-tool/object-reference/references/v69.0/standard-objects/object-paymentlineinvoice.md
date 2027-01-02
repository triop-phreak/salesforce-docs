---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ac584ad80be73247bdf0a3e1d68d2ffc3c4d015b8c61cd72ab385f952fef944
title: PaymentLineInvoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentlineinvoice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlineinvoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4a64c1b9036de763ee4f0851c60910ab64e3137e7ecb757368f12b0363fe297
products:
  - Salesforce Platform
---
# PaymentLineInvoice

Represents a payment allocated to or unallocated from an invoice.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Payments entities, your org must have a Salesforce Order Management license with the Payment Platform org permission activated. Commerce Payments entities are available only in Lightning Experience.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Total amount applied or unapplied by this payment line.

### AppliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date that this line was applied to an invoice or payment. If this field is null, it inherits the value of the payment line invoice’s Date field.

### AssociatedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The account for this payment line’s target invoice.

This is a relationship field.
- **Relationship name:** AssociatedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AssociatedPaymentLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The paymentLine that was unapplied. Populated only when PaymentLineInvoice’s Type field has a value of Unapplied.

This is a relationship field.
- **Relationship name:** AssociatedPaymentLine
- **Relationship type:** relationship
- **Refers to:** [PaymentLineInvoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlineinvoice.html)

### CollectionUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Relationship name:** CollectionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Users can add comments to provide additional details about a record. Maximum of 1000 characters.

### Date

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date and time that this payment line was created.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Defines the date and time when the payment line application or unapplication becomes effective.

### EffectiveImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows how this payment invoice line impacts a customer’s accounts receivable. This value is positive when PaymentLineInvoice’s Type field is Applied, and negative when PaymentLineInvoice’s Type is Unapplied. If there’s an unapplied line related to this record, EffectiveImpactAmount has a value of 0.

  **note:** EffectiveImpactAmount evaluates only the applied and unapplied line pair. Therefore, the effective impact amount could be different for different lines within the same payment.

### HasBeenUnapplied

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether this payment line has been unapplied from the target invoice. Has a value of NA when PaymentInvoiceLine’s Type field has a value of Unapplied. Can be No or Yes if Type has a value of Applied.
- **Possible values:**
  - **NA** — NA
  - **No** — No
  - **Yes** — Yes

### ImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows the payment’s financial impact against the customer’s accounts receivable. If PaymentLineInvoice has a Type of Applied, the ImpactAmount is the negative equivalent of the line’s Amount field. Otherwise, ImpactAmount equals Amount.

### InvoiceBalance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Target invoice for this payment line.

This is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** masterdetail
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### PaymentBalance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total balance of this line’s parent payment record following the application or unapplication of this payment line.

### PaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Parent payment for this payment line.

This is a relationship field.
- **Relationship name:** Payment
- **Relationship type:** relationship
- **Refers to:** [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html)

### PaymentLineInvoiceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-defined unique ID for this payment line.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether this payment line has been applied or unapplied to the target invoice.
- **Possible values:**
  - **Applied** — Applied
  - **Unapplied** — Unapplied

### UnappliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date that this payment line was unapplied from the target invoice. Populated only when the Type field equals Unapplied. Inherits the value of the Date field.

## Usage

Use a payment line to apply all or part of a payment’s balance to an invoice. The PaymentLineInvoice object represents the balance taken from the payment and applied toward the invoice. You can apply a payment’s balance when you create the payment record or afterward. The payment line must have the same currency as the parent payment.

A payment line has an amount, which represents the total amount taken from the payment, and balance, which represents the remaining amount after the payment line has been applied to an invoice. A payment’s amount can’t be less than the sum of all of its payment line amounts.

One payment can have multiple payment lines. A payment line must be related to only payment.

You can create multiple payment lines on a payment apply each line to different invoices on the same account, or to invoices on different accounts.

![An image showing how one payment's payment lines can apply to invoices across different accounts.](https://developer.salesforce.com/docs/platform/object-reference/references/images/Sforce_payment_flow.png)

Here’s one way you could use Salesforce API to apply a payment to an invoice using a payment line.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentLineInvoiceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

