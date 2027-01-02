---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21ed9013d9efc789e3b7cae02923f8293f826384a2590048d78377f5a342f65f
title: InsPolicyCvrRelatedObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicycvrrelatedobj.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicycvrrelatedobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 623f7a88e180b34866ee355b9776d5e34548e46e689dbe3fbaa93986bb5b6492
products:
  - Financial Services
---

# InsPolicyCvrRelatedObj

Represents the relationship between an Insurance Policy Coverage and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on Insurance Policy Coverage. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy coverage associated with the related object.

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
- **Description**: The name of the insurance policy coverage related object record.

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

- [InsPolicyCvrRelatedObjFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InsPolicyCvrRelatedObjHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
