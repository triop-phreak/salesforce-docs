---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 934ffa101b7db8b0b8b6eea4494f17bb90157f29af4f75d2acd0ce99ff149d63
title: AttribModelRelatedType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-attribmodelrelatedtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelrelatedtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a779d2adcef5ca31d663568dbea17bf6b97b099e1eb7bd6aeff952b2066f2afd
products:
  - Salesforce Platform
---
# AttribModelRelatedType

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AttribModelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModel
- **Relationship type:** masterdetail
- **Refers to:** [AttribModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html)

### AttribModelRelatedTypeDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AttribModelRelatedTypeDef
- **Relationship type:** relationship
- **Refers to:** AttribModelRelatedTypeDef

### AttributionModelType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Attribution Model Related Type.

