---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4c4710120c966b392ad81ec24bce702a99a0646e3400855b3ff7ddb44c5bc05
title: PaymentCreditLinePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentcreditlinepayment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcreditlinepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 337c55f460dfcf14f3aa6e7ced149d08fb8e91cdf949362568ae5a438b68b88a
products:
  - Salesforce Platform
---
# PaymentCreditLinePayment

A payment credit line payment.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce or D2C Commerce license is enabled. Users require the PaymentCredit and PaymentPlatform permission sets.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** Amount to apply to or unapply from the payment to the credit.

This is a required field.

### AppliedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date payment was applied. Can be the current date or a provided date.

### AssociatedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the customer account.

This field is a relationship field.
- **Relationship name:** AssociatedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AssociatedLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the associated line.

This field is a relationship field.
- **Relationship name:** AssociatedLine
- **Relationship type:** relationship
- **Refers to:** [PaymentCreditLinePayment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcreditlinepayment.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description regarding the payment credit.

### HasBeenUnapplied

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the refund line record with type `Applied` has been unapplied. Not applicable for a refund line record with type `Unapplied`.

This is a required field.

### PaymentCreditId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the payment credit.

This field is a relationship field.

This is a required field.
- **Relationship name:** PaymentCredit
- **Relationship type:** relationship
- **Refers to:** [PaymentCredit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentcredit.html)

### PaymentCreditLinePaymentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### PaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the applied payment credit.

This field is a relationship field.
- **Relationship name:** Payment
- **Relationship type:** masterdetail
- **Refers to:** [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Payment credit type. This is a required field.
- **Possible values:**
  - **Applied** — Applied
  - **Unapplied** — Unapplied

### UnappliedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date payment was unapplied. Can be the current date or a provided date.

