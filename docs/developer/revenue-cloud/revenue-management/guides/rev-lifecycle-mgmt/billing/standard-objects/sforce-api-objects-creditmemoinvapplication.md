---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b59798f4c94825f1e211a467831fc3d7de9db318bfae653fe69d827a6274716
title: CreditMemoInvApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-creditmemoinvapplication.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditmemoinvapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 682062b87cf80ff2a8b4d08d4a0ccbb494a01192da6fcbb08d9f753458672ba8
products:
  - Revenue Cloud
---

# CreditMemoInvApplication

Represents information about the application of a credit memo to an invoice. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules

You need the Credit Memo Operations User permission set to access this object.

## Fields

### Amount

-   **Type**: currency
-   **Properties**: Filter, Sort
-   **Description**: Required. The amount of the credit memo that was applied to or unapplied from the invoice.

### AppliedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the credit memo was applied. If the credit memo invoice application's type is `Unapplied`, this value is inherited from the `Applied` date of the credit memo referenced in the `AssociatedLineId` field.

### AssociatedLineId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the original credit memo invoice application for a credit memo invoice application that represents an unapplied credit memo.

This field is a relationship field.

-   **Relationship Name**: AssociatedLine
-   **Refers To**: CreditMemoInvApplication

### CreditMemoBalance

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The balance of a credit memo after it's applied or unapplied. This field is a snapshot of the credit memo's balance after the action. This field isn't updated after further changes to the credit memo balance.

### CreditMemoId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The credit memo that was applied or unapplied.

This field is a relationship field.

-   **Relationship Name**: CreditMemo
-   **Refers To**: CreditMemo

### CreditMemoInvoiceNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. An auto-generated number identifying the credit memo invoice application.

### Date

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the credit memo amount was applied to the invoice.

### Description

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: Additional details about the credit memo applied to an invoice.

### EffectiveDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The effective date of the application or unapplication of credit. You can provide this value when applying or unapplying the credit memo. This field is optional and provided only for reporting purposes. It doesn't affect the credit memo invoice application's other fields.

### HasBeenUnapplied

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies whether this credit memo application has been unapplied from the target invoice.

Valid values are `NA`, `No`, or `Yes`.

### ImpactAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The net adjustment to the invoice's balance after a credit memo is applied or unapplied. If a credit memo was applied, this value is the negative version of the credit memo invoice application's `Amount` field. If a credit memo was unapplied, this value is the positive version of the credit memo invoice application's `Amount` field.

This field is a calculated field.

### InvoiceBalance

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The balance of the credit memo after a credit memo is applied or unapplied. This field is a snapshot of the credit memo's balance after the action. This field isn't updated after further changes to the credit memo balance.

### InvoiceId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The invoice to which the credit memo is applied.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Relationship Type**: Master-detail
-   **Refers To**: Invoice (the master object)

### LegalEntityAccountingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The legal entity accounting period record that’s related to the credit memo invoice application. This field is available in API version 67.0 and later.

This field is a relationship field.

-   **Relationship Name**: LegalEntityAccountingPeriod
-   **Refers To**: LegalEntyAccountingPeriod

### LegalEntityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The legal entity record that’s related to the credit memo invoice application. This field is available in API version 67.0 and later.

This field is a relationship field.

-   **Relationship Name**: LegalEntity
-   **Refers To**: LegalEntity

### Type

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Required. Specifies whether the credit memo line application was generated because of an apply action (application) or an unapply action (unapplication).

Valid values are `Applied` or `Unapplied`.

### UnappliedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this application was unapplied from the target invoice.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[CreditMemoInvApplicationFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[CreditMemoInvApplicationHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

