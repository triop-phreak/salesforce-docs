---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb22663c21ed4e767c66ff9eced97647b4fd1e990cffb876333dc6622ad5aef
title: InsPolicyRelatedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicyrelatedobject.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicyrelatedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 020767f782a50cd0af997a9af8039e1933bb7d0f928d2831120819e38ac0e714
products:
  - Financial Services
---

# InsPolicyRelatedObject

Represents the relationship between an Insurance Policy and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on Insurance Policy. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InsurancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy that's associated with the related object.

  This field is a relationship field.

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
- **Description**: The name of the insurance policy related object record.

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The identifier of the record that's used to get the details of the related insurance policy object.

### RelatedRecordObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The name of the object that's associated with the related record identifier.

### UsageType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the usage of the related record object.
- **Default value**: `ExtendedAttribute`
- **Possible values**:

  - `ExtendedAttribute`—Extended Attribute

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPolicyRelatedObjectFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InsPolicyRelatedObjectHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
