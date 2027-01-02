---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61c33a204f94c7f718d745bb4e8b60cf4fa273eb52bb1f55c07fe1134f9f06a6
title: PaymentRequestLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-paymentrequestline.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-paymentrequestline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2156bd88ee76fc2d01ead0711a5dd3e9ffbecc432ff4864d0c999e8bef5231c6
products:
  - Financial Services
---

# PaymentRequestLine

Represents the line item details of the financial compensation request. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if the add-on license for Claims Management is enabled.

## Fields

### AdjustmentAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Adjustment amount for reasons such as copay, deductible, and coinsurance.

### AdjustmentReason

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The reason for adjustment.

  Possible values include:

  - `Coinsurance`
  - `Copay`
  - `Deductible`

### BenefitName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of benefit associated with the payment request line, such as Physical Therapy or Ambulance Transportation.

### ClaimItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The claim item associated with the payment request line.

  This is a relationship field.

- **Relationship Name**: ClaimItem
- **Relationship Type**: Lookup
- **Refers To**: ClaimItem

### DiagnosticCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The diagnostic code associated with the payment request line.

  This is a polymorphic relationship field.

- **Relationship Name**: DiagnosticCode
- **Relationship Type**: Lookup
- **Refers To**: CodeSet, CodeSetBundle

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date of services represented in the payment request line.

### FacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The facility associated with the payment request line.

  This is a polymorphic relationship field.

- **Relationship Name**: Facility
- **Relationship Type**: Lookup
- **Refers To**: Account, Location

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Payment Request Line.

### PaymentRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The payment request associated with the payment request line.

  This is a relationship field.

- **Relationship Name**: PaymentRequest
- **Relationship Type**: Lookup
- **Refers To**: PaymentRequest

### Quantity

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of units the payment request line represents, such as number of days in hospital.

### QuantityUnitOfMeasure

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Unit of measure for the quantity field.

  Possible values include:

  - `Days`
  - `Nights`
  - `Visits`

### RequestedAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Amount that the requestor is seeking for payment, which is the service amount minus the adjustment amount.

### ServiceAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total service amount for the payment request line before adjustments.

### ServiceCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service code associated with the payment request line.

  This is a polymorphic relationship field.

- **Relationship Name**: ServiceCode
- **Relationship Type**: Lookup
- **Refers To**: CodeSet, CodeSetBundle

### ServiceProviderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service provider associated with the payment request line.

  This is a polymorphic relationship field.

- **Relationship Name**: ServiceProvider
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact

### ServiceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Type of requested service.

  Possible values include:

  - `Device`
  - `Medication`
  - `Procedure`
  - `Repairs`

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start date of services represented in the payment request line.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the payment request line.

  Possible values include:

  - `Paid`
  - `Partially Paid`
  - `Received`

### UnitPrice

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Unit Price for the quantity and quantity unit of measure.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PaymentRequestLineChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.

- [PaymentRequestLineFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PaymentRequestLineHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
