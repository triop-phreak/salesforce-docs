---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bda3c69d9b43cab2ccf08f94a0b029edbe2ad15f42e00aacb14e4a0ad8a3b75d
title: CreditMemo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-creditmemo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14bdc482f4a16c5aa43b787bedda7f4b54081e4320386b8a1216461ae0820589
products:
  - Salesforce Platform
---

# CreditMemo

Represents a document that is used to reduce the amount that a buyer owes a seller under the terms of an earlier invoice.

A credit memo always decreases the balance of an invoice. Users can apply positive credit memos to positive invoices, for example, a $10 credit memo reduces the balance of a $100 invoice line to $90.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available with Order Management, Subscription Management, and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.md).

## Fields

### Balance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the credit memo that's available for allocation.

### BillToContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Inherited from the account’s Bill to Account field.

This field is a relationship field.
- **Relationship name:** BillToContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### BillingAccountId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Update
- **Description:** The customer account associated with this credit memo.

This field is a relationship field.
- **Relationship name:** BillingAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### BillingProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** BillingProfile
- **Relationship type:** relationship
- **Refers to:** BillingAccount

### Category

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### CorpCrcyCnvTotAmtWithTax

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CreationMode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether the credit memo originated in Salesforce or an external system.
- **Possible values:**
  - **External** — External
  - **Salesforce** — Salesforce

### CreditDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date when the credit memo was posted.

### CreditMemoLockedDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### CreditMemoNumber

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** A credit memo numbering alternative to DocumentNumber, containing a number in a format of your choice. Credit memo numbering is optional.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the credit memo.

### DocumentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated number for organizing financial documents, for example DOC-0000123.

### EffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Represents the effective date of the credit memo. If this field is empty, the credit date is used. For reporting purposes only; this field drives no other logic.

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Contains an external system’s ID for the credit memo.

### ExternalReferenceDataSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Contains the name of the external system that also contains the credit memo.

### FuncCrcyCnvTotAmtWithTax

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### IsCreditMemoLocked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### NetCreditsApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Represents the total difference between the credit applied to and credit unapplied from the invoice.

This field is a calculated field.

### ReasonCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### ReferenceEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Description:** The ID of the record that this credit memo was generated from. For example, the order, order summary, or invoice.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceEntity
- **Relationship type:** polymorphic
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### SequencePolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** SequencePolicy
- **Relationship type:** relationship
- **Refers to:** SequencePolicy

### SettlementLevel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0

### SourceAction

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** Indicates which Salesforce API created the credit memo.
- **Possible values:**
  - **Invoice** — Invoice — Indicates that Credit Invoice API created the credit memo and applied it to the invoice.
  - **NegativeInvoiceLineConversion** — NegativeInvoiceLineConversion — Indicates that Subscription Management created the credit memo when a negative invoice line was converted.
  - **Standalone** — Standalone — Indicates that the Credit Memo API created the credit memo.
  - **VoidPostedInvoice** — VoidPostedInvoice — Indicates that the Void a Posted Invoice API created the credit memo to offset the amount that was voided on the invoice.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** Status of the credit memo.
- **Possible values:**
  - **Canceled** — Canceled — Indicates that the credit memo isn't being used and doesn't have a financial impact.
  - **Error** — Error — Indicates that the credit memo has an error and doesn’t have a financial impact.
  - **Pending** — Pending — Indicates that the credit memo is being processed but hasn't yet been posted as a financial transaction.
  - **Posted** — Posted — The credit memo has been recorded as a financial transaction. Most fields can’t be edited.

### TaxLocaleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of `TotalAmount` values for the credit memo’s adjustment lines.

This field is a calculated field.

### TotalAdjustmentAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The sum of the credit memo’s adjustment line amounts, including tax.

### TotalAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The sum of the credit memo’s adjustment line tax. Adjustment line balances are excluded.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of the credit memo’s `TotalLineAmount` and `TotalAdjustmentAmount`.

This field is a calculated field.

### TotalAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total credit memo amount, with tax included.

This field is a calculated field.

### TotalChargeAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of `TotalAmount` values for the credit memo’s charge lines.

This field is a calculated field.

### TotalChargeAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The sum of the credit memo’s charge line amounts, including tax.

### TotalChargeTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0

### TotalCreditAmountApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Credit memo amount that's been applied to invoices.

### TotalCreditAmountUnapplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Credit memo amount that's been unapplied from invoices.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of `TotalAmount` values for the credit memo’s tax lines.

This field is a calculated field.

### TotalTaxesCapturedAtHeader

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CreditMemoFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CreditMemoHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CreditMemoOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CreditMemoShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

