---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7c0d2df8620df98da802ef6fc80450815d842f3a86be9d9440fd3eeb155e011
title: CareProgramProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-careprogramproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-careprogramproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced790945d8a2bda5d800367c90a3800f5be16e77f6d501eefe7398c91c23e43
products:
  - Life Sciences
---

# CareProgramProduct

Standard and custom fields extend the standard CareProgramProduct object to represent one or more life sciences products that a care program is applicable to.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The care program associated with a care program product. This field is a relationship field.
- **Relationship Name**: CareProgram
- **Refers To**: CareProgram

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LifeSciMarketableProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product associated with the provider engagement compliance program. This field is a relationship field.
- **Relationship Name**: LifeSciMarketableProduct
- **Refers To**: LifeSciMarketableProduct

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the care program product.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
- **Relationship Name**: Owner
- **Refers To**: Group, User

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The external system from which the care program product was sourced.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system. This field is unique within your organization

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the product in the context of a care program.
- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`

