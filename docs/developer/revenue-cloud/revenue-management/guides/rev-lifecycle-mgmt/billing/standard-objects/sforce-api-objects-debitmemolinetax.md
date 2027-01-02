---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e4c21098ec008e592285d801cde4c6bb91e24230c4faa4e512c7c09158fe0b
title: DebitMemoLineTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-debitmemolinetax.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-debitmemolinetax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4af27e9cb14803fe62728eb6ccb57984338b11f6c9ef566e460622b08ca3c844
products:
  - Revenue Cloud
---

# DebitMemoLineTax

Represents the tax information for a debit memo line. This object is available in API version 66.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

You need Revenue Cloud Billing license and the Tax Admin permission set to access this object.

## Fields

### BillingAddressId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The billing address specified in the parent debit memo line.

This field is a relationship field.

- **Relationship Name**: BillingAddress
- **Refers To**: DebitMemoAddress

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: Required. The currency ISO code of the corporate currency.

### DebitMemoLineId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: Required. The parent debit memo line that the debit memo tax line is related to.

This field is a relationship field.

- **Relationship Name**: DebitMemoLine
- **Relationship Type**: Master-detail
- **Refers To**: DebitMemoLine (the master object)

### DebitMemoLineTaxNumber

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Required. An auto-generated number that identifies a debit memo line tax.

### Description

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of the debit memo line tax.

### EndDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The end date of the debit memo line tax that determines which billing cycle it's associated with.

### JurisdictionTaxCode

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The code of the jurisdiction that's used to calculate the tax rate for the parent debit memo line.

### JurisdictionTaxName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The user-defined name for the debit memo line tax.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed a debit memo line tax record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed a debit memo line tax record. If this value is null, it’s possible that the user only accessed the debit memo line tax record or a related list view (`LastReferencedDate`), but not viewed the debit memo line tax record itself.

### LegalEntityAccountingPeriodId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The legal entity accounting period record associated with the debit memo line.

This field is a relationship field.

- **Relationship Name**: LegalEntityAccountingPeriod
- **Refers To**: LegalEntyAccountingPeriod

### LegalEntityId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The legal entity record associated with the debit memo line.

This field is a relationship field.

- **Relationship Name**: LegalEntity
- **Refers To**: LegalEntity

### ShipFromAddressId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The shipping address specified in the parent debit memo line.

This field is a relationship field.

- **Relationship Name**: ShipFromAddress
- **Refers To**: DebitMemoAddress

### StartDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The start date of the debit memo line tax that determines which billing cycle it's associated with.

### TaxAmount

- **Type**: currency
- **Properties**: Filter, Sort
- **Description**: Required. The total amount of the debit memo line tax.

### TaxAmountRoundingVariance

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The difference between the unrounded and rounded tax amount. Available in API version 69.0 and later.

### TaxRate

- **Type**: percent
- **Properties**: Filter, Nillable, Sort
- **Description**: The percentage that's used to calculate tax amount based on the charge amount.

### TaxTransactionNumber

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The transaction number in the external tax engine that calculated the tax for the parent debit memo line.
