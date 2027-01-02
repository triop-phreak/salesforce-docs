---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a48b9f48630bf2e2aea3cfb962a3ab4096e54e5f843961ff54b1d81a2f1e3243
title: ClaimCovPaymentAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimcovpaymentadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimcovpaymentadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0018619950f0fdbe27a2f45a42f6faef800faddec3d6c7e0092cfe3e32dacefa
products:
  - Financial Services
---

# ClaimCovPaymentAdjustment

Represents the amount increased or decreased on a claim coverage payment as adjustments such as deductibles, copays, or coinsurance when applied on a claimed amount. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount after adjustments are made in account for deductibles, copay, or coinsurance.

### AdjustmentReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the claim coverage payment detail adjustment such as deductible, copay, or coinsurance.

### ClaimCoveragePaymentDetailId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Claim Coverage Payment Detail associated with the Claim Coverage Payment Adjustment.

  This field is a relationship field.

- **Relationship Name**: ClaimCoveragePaymentDetail
- **Relationship Type**: Lookup
- **Refers To**: ClaimCoveragePaymentDetail

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `AED`—UAE Dirham
  - `CAD`—Canadian Dollar
  - `GBP`—British Pound
  - `JPY`—Japanese Yen
  - `USD`—U.S. Dollar

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the claim coverage payment detail is active (true) or not (false) in relation to the associated Claim Coverage Payment Detail record. This field is available from API version 65.0 and later.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the claim coverage payment adjustment.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClaimCovPaymentAdjustmentChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.
