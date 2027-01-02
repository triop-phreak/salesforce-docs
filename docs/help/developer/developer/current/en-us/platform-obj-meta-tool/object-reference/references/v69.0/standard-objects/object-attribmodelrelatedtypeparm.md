---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f955d269048ae14ac1ca719d28cb0cc12fd023587af02481610e7d3672c8ade5
title: AttribModelRelatedTypeParm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodelrelatedtypeparm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelrelatedtypeparm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3511b23629fe772eccf165c89c8fcff081f452c562db2322571a366366f392d1
products:
  - Salesforce Platform
---

# AttribModelRelatedTypeParm

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AttribModelRelatedTypeId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModelRelatedType
- **Relationship type:** masterdetail
- **Refers to:** [AttribModelRelatedType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelrelatedtype.html)

### AttribModelRelatedTypeParmDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModelRelatedTypeParmDef
- **Relationship type:** relationship
- **Refers to:** AttribModelRelatedTypeParmDef

### Key

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Attribution Model Related Type Parameter.

### Value

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

