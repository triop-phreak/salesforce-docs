---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad8cc0d64fb4b3479baaa3f4621492f6cd0b4c631bcf978fb54861aa7b308742
title: InsPlcyLimitTracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insplcylimittracking.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insplcylimittracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 070d17effc4779be673bbbb806e83e07966771f71ef28e8ee3f88c56813f902c
products:
  - Financial Services
---

# InsPlcyLimitTracking

Represents the calculated values based on the consumption of the policy and coverage attributes during claims processing. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalcInitialAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The calculated currency amount that's used as the base value for tracking the policy attribute consumption.

### CalcInitialValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count that's used as the base for tracking the policy attribute consumption.

### ClaimCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The claim coverage that's associated with the insurance policy limit tracking.

### ClaimCoveragePaymentDetailId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim coverage payment detail that's associated with the insurance policy limit tracking.

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim that's associated with the insurance policy limit tracking.

### ClaimItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim item that's associated with the insurance policy limit tracking.

### InsPlcyLimitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance policy limit that's associated with the insurance limit tracking.

### InsPlcyLimitTrackingName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the insurance policy limit tracking record.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### PostedAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount posted by the claimant when submitting the claim.

### PostedValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count that's populated when submitting the claim.

### PymtDtlOperationNbr

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The sequential number that's assigned to the insurance policy limit tracking record corresponding to the claim coverage payment detail operation.

  Available in API version 66.0 and later.

### RemainingAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The remaining amount to carry forward for the next payment. It's the difference between the calculated initial amount and the requested amount.

### RemainingValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The remaining value to carry forward for the next payment. It's the difference between the calculated initial value and the requested value.

### RequestedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date on which the claim payment was requested.

### Status

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The status of the record.

  Available in API version 66.0 and later.

- **Possible values**:

  - `Created`
  - `Intermediate`
  - `Reversed`

### TotalUsedAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total amount used till date.

### TotalUsedValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The total value used till date.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPlcyLimitTrackingHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [InsPlcyLimitTrackingShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
