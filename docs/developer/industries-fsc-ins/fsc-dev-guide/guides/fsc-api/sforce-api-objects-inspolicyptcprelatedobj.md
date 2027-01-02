---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9304df334dba6a442959fa98542719ef0383b99fe4363fcbc7180a72c43d8d3b
title: InsPolicyPtcpRelatedObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicyptcprelatedobj.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicyptcprelatedobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe0b37fb860e027a5953852d3a338f807f5b76c8665c091e982c1903c2819b41
products:
  - Financial Services
---

# InsPolicyPtcpRelatedObj

Represents the relationship between an Insurance Policy Participant and a related object. The values of the attributes from the related object are referenced by the relevant product attributes on Insurance Policy Participant. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InsurancePolicyParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy participant associated with the related object.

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
- **Description**: The name of the insurance policy participant related object record.

### RelatedRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The identifier of the record that's used to get the details of the related insurance policy participant object.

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

- [InsPolicyPtcpRelatedObjFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InsPolicyPtcpRelatedObjHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
