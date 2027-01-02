---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 012e6c01da3e050c5e4393d491ca408bd1228af72e65fe1a39f1cadd63afa604
title: InsPolicyAssetRelatedObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicyassetrelatedobj.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicyassetrelatedobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe2b6443fdb07af5b5af91e7711323e6d469991fb460986da0dfe146a26c217d
products:
  - Financial Services
---

# InsPolicyAssetRelatedObj

Represents the relationship between an Insurance Policy Asset and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on Insurance Policy Asset. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InsurancePolicyAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy asset associated with the related object.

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
- **Description**: The name of the insurance policy asset related object record.

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The identifier of the record that's used to get the details of the related insurance policy coverage object.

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

- [InsPolicyAssetRelatedObjFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InsPolicyAssetRelatedObjHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
