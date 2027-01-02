---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105ed26208a893ab581bc92a2c8c41788c9ab0260f3664286641a636f1977607
title: RefundLinePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-refundlinepayment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refundlinepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aec117d1305560bb1048c809e9991a63c1478d052bef9a4f1f43436ce280810
products:
  - Salesforce Platform
---
# RefundLinePayment

A refund line that has been applied to a payment.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Payments entities, your org must have a Salesforce Order Management license with the Payment Platform org permission activated.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** The total amount applied to or unapplied from a payment by the refund line.

### AppliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date that the refund was applied to the linked payment.

### AssociatedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The account for the payment that received the refund.

This is a relationship field.
- **Relationship name:** AssociatedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AssociatedRefundLinePaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The refundLine that was unapplied. Populated only when RefundLinePayment’s Type has a value of Unapplied.

This is a relationship field.
- **Relationship name:** AssociatedRefundLinePayment
- **Relationship type:** relationship
- **Refers to:** [RefundLinePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refundlinepayment.html)

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Users can add comments to provide additional information on the refund line payment.

### Date

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** By default, the day the refund line payment record was created. Users can also enter a different date.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Defines the date and time when the refund line application or unapplication becomes effective.

### EffectiveImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows how this payment refund line impacts a customer’s accounts receivable. This value is positive when RefundLinePayment’s Type field is Applied, and negative when RefundLinePayment’s Type is Unapplied. If there’s an unapplied line related to this record, EffectiveImpactAmount has a value of 0.

  **note:** EffectiveImpactAmount evaluates only the applied and unapplied line pair. Therefore, the effective impact amount could be different for different lines within the same refund.

### HasBeenUnapplied

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Shows whether this refund line has been unapplied.
- **Possible values:**
  - **No** — No

### ImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows how this payment refund line impacts a customer’s accounts receivable. This value is positive when RefundLinePayment’s Type field is Applied, and negative when RefundLinePayment’s Type is Unapplied.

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
- **Description:** The payment record’s balance following the application or unapplication of this refund line.

### PaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The payment record that this refund line targets. Refund applications and unapplications are made against this payment.

This is a relationship field.
- **Relationship name:** Payment
- **Relationship type:** masterdetail
- **Refers to:** [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html)

### RefundBalance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The refund record’s balance following the application or unapplication of this payment refund line.

### RefundId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The parent refund of this refund line.

This is a relationship field.
- **Relationship name:** Refund
- **Relationship type:** relationship
- **Refers to:** [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html)

### RefundLinePaymentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-created unique ID for this refund line.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether this line represents a refund that’s been applied or unapplied from a payment.
- **Possible values:**
  - **Applied** — Applied

### UnappliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date that this refund line was unapplied from a payment.

## Usage

When you’re ready to apply a refund’s balance to a payment, create a refund line (`RefundLinePayment`). The refund line represents the balance taken from the payment and applied toward the invoice. You can apply a refund’s balance when you create the refund record or afterward. The refund line must have the same currency as the parent refund.

A refund has an amount, which represents the total amount taken from the refund, and a balance, which represents the remaining amount after the refund line has been applied to a payment. A refund’s amount can’t be less than the sum of all of its refund line amounts. You can apply any portion of a refund’s balance to a payment.

You can apply a refund to transactions on the same account or to different transacations across different accounts.![An example of a refund with three refund lines. The first two lines are applied to two payments on an account. The third line is applied to a payment on a different account.](https://developer.salesforce.com/docs/platform/object-reference/references/images/Sforce_refund_flow.png)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RefundLinePaymentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

