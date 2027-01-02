---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ddf1d76b4b77685cbe15c88c85c34fac7c4a4f90b4ac574a480a5f73216e797
title: ClaimCovReserveAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimcovreserveadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimcovreserveadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d238581c00171782641fcb108aa0ceafc8bc5ab51c673b0918bb854ecc525a4
products:
  - Financial Services
---

# ClaimCovReserveAdjustment

Represents the amount adjusted on a claim coverage reserve as the reserve is changed and payments are made. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount after adjustments are made in account for deductibles, copay, or coinsurance.

### AdjustmentReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the claim coverage reserve adjustment.

### ClaimCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Claim Coverage associated with the Claim Coverage Reserve Adjustment.

  This field is a relationship field.

- **Relationship Name**: ClaimCoverage
- **Relationship Type**: Lookup
- **Refers To**: ClaimCoverage

### ClaimCoverageReserveDetailId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Claim Coverage Reserve Detail associated with the Claim Coverage Reserve Adjustment.

  This field is a relationship field.

- **Relationship Name**: ClaimCoverageReserveDetail
- **Relationship Type**: Lookup
- **Refers To**: ClaimCoverageReserveDetail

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
- **Description**: The name of the claim coverage reserve adjustment.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClaimCovReserveAdjustmentChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.
