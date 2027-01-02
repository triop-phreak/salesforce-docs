---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fad763f3d21e5ef3e5f198cea4f57676a8014841d27cd492e8810b3bf8ae42fd
title: ProgramProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-programproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-programproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8497824b8412b9b75199b56cdbab6ab5d27e6e4134d46e8f10864c187b513731
products:
  - Energy and Utilities
---

# ProgramProduct

Represents a junction between Program and Product2. This will hold Product2 values related to a Program. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The following fields are available only with the E&U Cloud Program Access permission set.

## Fields

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the ProgramProduct object.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Product2 object associated with the Program. This field is a relationship field.
- **Relationship Name**: Product
- **Relationship Type**: Lookup
- **Refers To**: Product2

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Program parent object associated with the record. This field is a relationship field.
- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program

### RequiredDocuments

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The documents required by the customer or contractor so that the application may be approved for this measure within this program.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the ProgramProduct object.
- **Possible values**:

  - `Active`
  - `Inactive`
  - `Pending For Approval`
