---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f7075083273f1715c925c4f79ba9dc1816134f5115bf41a71f8886f6962e26d
title: PaymentLineInvoiceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-paymentlineinvoiceline.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-paymentlineinvoiceline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6db06b8ccf2ee961cd9d7a71c53e0ff16db6016dd437b231bfdbff8bc223d81a
products:
  - Revenue Cloud
---

# PaymentLineInvoiceLine

Represents information about a payment line that's applied to or unapplied from an invoice line. This object is available in API version 64.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Payment Admin permission set or the Payment Operations User permission set to access this object.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The account of the customer who made a payment that's related to the payment line invoice line.

This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Sort
- **Description**: Required. The amount that's been applied or unapplied by a payment line.

### AppliedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: The date and time when a payment line was applied to an invoice line.

### AppliedImpactAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: If the payment line invoice line's `Type` value is `Applied`, the applied impact amount is the same as the `ImpactAmount` value. The applied impact amount is 0 when the `Type` value is `Unapplied`.

This field is a calculated field.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Additional details about the payment line invoice line.

### EffectiveDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: The date and time when a payment line's application to or unapplication from an invoice line becomes effective.

### ImpactAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: If the payment line invoice line's `Type` value is `Applied`, the impact amount is the negative equivalent of the payment line invoice line's `Amount` value. Otherwise, it's equal to the payment line invoice line's `Amount` value.

This field is a calculated field.

### InvoiceLineBalance

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The balance of the invoice line after a payment line was applied to it or unapplied from it.

### InvoiceLineId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The invoice line to which a payment line has been applied or unapplied.

This field is a relationship field.

- **Relationship Name**: InvoiceLine
- **Relationship Type**: Master-detail
- **Refers To**: InvoiceLine (the master object)

### InvoiceLineTaxId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the invoice line tax record that's related to the payment line invoice line. Available in API version 68.0 and later.

This field is a relationship field.

- **Relationship Name**: InvoiceLineTax
- **Refers To**: InvoiceLineTax

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LegalEntityAccountingPeriodId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The legal entity accounting period related to the payment line invoice line.

This field is a relationship field.

- **Relationship Name**: LegalEntityAccountingPeriod
- **Refers To**: LegalEntyAccountingPeriod

### LegalEntityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The legal entity related to the payment line invoice line.

This field is a relationship field.

- **Relationship Name**: LegalEntity
- **Refers To**: LegalEntity

### PaymentBalance

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The balance of the Payment record after it was applied to or unapplied from an invoice line.

### PaymentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The parent Payment record that's related to the payment line invoice line.

This field is a relationship field.

- **Relationship Name**: Payment
- **Refers To**: Payment

### PaymentLineInvoiceLineNumber

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Required. An auto-generated number identifying the payment line invoice line.

### RelatedPaymentLineInvcLineId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The related payment line invoice line with the `Type` value as `Applied` when the payment line invoice line's `Type` value is `Unapplied`.

This field is a relationship field.

- **Relationship Name**: RelatedPaymentLineInvcLine
- **Refers To**: PaymentLineInvoiceLine

### SettlementType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the type of amount settled by the payment line that’s applied to the invoice line. This field is available in API version 68.0 and later.

Valid values are `Balance`, `Charge`, or `Tax`.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: Required. Specifies whether a payment line has been applied to or unapplied from an invoice line.

Valid values are `Applied` or `Unapplied`.

### UnappliedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: The date and time when a payment line was unapplied from an invoice line.

### UnappliedStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: Required. Specifies whether a payment line has been unapplied from an invoice line.

Valid values are `NA`—Not Applicable, `No`, or `Yes`.
