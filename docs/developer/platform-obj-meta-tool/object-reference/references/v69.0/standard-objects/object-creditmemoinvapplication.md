---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab6d4bbcde0568b4f6e0267cc2f71715a1860d369cdbf760d1a3ee2656d0864
title: CreditMemoInvApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-creditmemoinvapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoinvapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b4f2198ed3f04e66131a087229c6430c62c2c73ca6748cf67ed37102692b919
products:
  - Salesforce Platform
---

# CreditMemoInvApplication

Represents an amount applied from a credit memo to an invoice.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoinvapplication.md).

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort
- **Description:** The amount of the credit memo that was applied to or unapplied from the invoice.

### AppliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date when the credit memo was applied. If the credit memo invoice application's type is `Unapplied`, this value is inherited from the Applied date of the credit memo referenced in the AssociatedLineId.

### AssociatedLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** For a credit memo invoice application that represents an unapplied credit memo, this field shows the original credit memo invoice application.

This field is a relationship field.
- **Relationship name:** AssociatedLine
- **Relationship type:** relationship
- **Refers to:** [CreditMemoInvApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoinvapplication.html)

### CreditMemoBalance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The balance of a credit memo after a credit memo is applied or unapplied. This field is a snapshot of the credit memo's balance after the action. It isn't updated after further changes to the credit memo balance.

### CreditMemoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The credit memo that was applied or unapplied.

This field is a relationship field.
- **Relationship name:** CreditMemo
- **Relationship type:** relationship
- **Refers to:** [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html)

### CreditMemoInvoiceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Number of the invoice to which a credit memo is applied.

### Date

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Date when the credit memo amount was applied to the invoice.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the credit applied to an invoice.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The effective date of the application or unapplication of credit. Users can provide this value when applying or unapplying the credit memo. This field is optional and provided only for reporting purposes. It doesn't affect the credit memo invoice application's other fields.

### HasBeenUnapplied

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Shows whether this credit memo application has been unapplied from the target invoice.
- **Possible values:**
  - **NA** — NA
  - **No** — No
  - **Yes** — Yes

### ImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The net adjustment to the invoice's balance after a credit memo is applied or unapplied. If a credit memo was applied, this value is the negative version of the credit memo invoice application's `Amount`. If a credit memo was unapplied, this value is the positive version of the credit memo invoice application's `Amount`.

This field is a calculated field.

### InvoiceBalance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The balance of the credit memo after a credit memo is applied or unapplied. This field is a snapshot of the credit memo's balance after the action. It isn't updated after further changes to the credit memo balance.

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the invoice to which credit is applied.

This field is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** masterdetail
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates whether the credit memo line application was generated because of an apply action (application) or an unapply action (unapplication).
- **Possible values:**
  - **Applied** — Applied
  - **Unapplied** — Unapplied

### UnappliedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date when this application was unapplied from the target invoice.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CreditMemoInvApplicationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CreditMemoInvApplicationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

