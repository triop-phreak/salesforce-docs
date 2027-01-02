---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef2f8664aec532b258c340de0632d5564381d86b570d3ffe7aecf09a3b887ebe
title: CmplVldProcdCtrlParmMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvldprocdctrlparmmap.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvldprocdctrlparmmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be986d1f2304c0c28a8765a02f9ec8905131c8df8853df07355ea0f562684043
products:
  - Industry Solutions
---

# CmplVldProcdCtrlParmMap

Represents the association between a Validation Procedure Control Param Map record and a Context Attribute for a specified Validation Procedure and Control. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmplValidationProcdControlId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the related validation procedure control.

  This field is a relationship field.

- **Relationship Name**: CmplValidationProcdControl
- **Relationship Type**: Master-detail
- **Refers To**: CmplValidationProcdControl (the master object)

### CmplValidationProcdParamId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the related validation procedure parameter.

  This field is a relationship field.

- **Relationship Name**: CmplValidationProcdParam
- **Refers To**: CmplValidationProcdParam

### ContextMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the related context mapping.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContextMapping
- **Refers To**: ContextNodeMapping

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the validation procedure control parameter map.

### UniqueIndexFormula

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The index formula.

  This field is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplVldProcdCtrlParmMapChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.




