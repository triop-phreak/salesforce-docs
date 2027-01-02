---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0822399c432e2cd7c6d77b36114e0c24e207d24a9f39a08cdacace50b18359a9
title: ClaimItemRelatedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimitemrelatedobject.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimitemrelatedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4fe3d4d30b419662b35dd7dd150c09be9bf5d1dd57d9bfbbf7356338d5c3713
products:
  - Financial Services
---

# ClaimItemRelatedObject

Represents the relationship between a claim item and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on the claim item. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClaimItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim item associated with the related object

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
- **Description**: The name of the claim item related object record.

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the object that's associated with the related record identifier.

### RelatedRecordObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the claim item related object record.

### UsageType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the usage of the related record object.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClaimItemRelatedObjectHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
