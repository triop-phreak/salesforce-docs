---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7eeea995fbece74b034ba25c5682abbd209f48f2b6bef481c0cb20b2e5b1f724
title: InsPlcyLimit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insplcylimit.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insplcylimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 329e7ae69e84982e2c55cf7f1fb0a6d7a949a51b3833bcfca2d652baf5ab327b
products:
  - Financial Services
---

# InsPlcyLimit

Represents the data that's used as a base to track the insurance policy consumption. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The currency amount for the insurance policy or coverage attributes.

### AssociatedAttributeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy attribute or insurance policy coverage attribute that's associated with the insurance policy limit.

### InsurancePlcyLmtCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique code of the insurance policy limits across all policy versions.

### InsurancePolicyAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy asset that's associated with the insurance policy limit.

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy coverage that's associated with the insurance policy limit.

### InsuredPolicyParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy participant that's associated with the insurance policy limit.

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the insurance policy limit record.

### PolicyVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance policy version that's associated with the insurance policy limit.

### ProdtAttrMappedScopeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product attribute mapped scope that's associated with the insurance policy limit.

### Value

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count for the insurance policy or coverage attributes.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPlcyLimitHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
