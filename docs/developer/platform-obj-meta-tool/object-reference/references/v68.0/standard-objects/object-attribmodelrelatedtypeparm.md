---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c562e8b95fe1d47d7680fe3e25d4ca36f064fd36045a6cfe73c6900473b796c3
title: AttribModelRelatedTypeParm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-attribmodelrelatedtypeparm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelrelatedtypeparm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b25086720465a4a884244f4159545879923a97f12ca9d4037fa843d6df2fee13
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

