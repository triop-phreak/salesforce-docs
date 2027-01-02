---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 107f6a5b40a6796963a97e88108bd3f3e5e915cfcaf975ae57397d907d2d6d18
title: CmplValidationProcdParam
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocdparam.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdparam.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 827ffb78cecb6509bf4ef80b6a12535a585b8787ab0b71cfaf9e39f2723adda6
products:
  - Industry Solutions
---

# CmplValidationProcdParam

Represents the input parameters passed in the business context when the Compliance API is invoked, and the output parameters expected by the Validation Procedure check. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmplValidationProcdVerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the related validation procedure version.

  This field is a relationship field.

- **Relationship Name**: CmplValidationProcdVer
- **Relationship Type**: Master-detail
- **Refers To**: CmplValidationProcdVer (the master object)

### DataType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Data type of the validation procedure parameter.
- **Possible values**:

  - `RecordID`—Record ID

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the validation procedure parameter.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the validation procedure parameter.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Type of the validation procedure parameter.
- **Possible values**:

  - `Input`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplValidationProcdParamChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.




