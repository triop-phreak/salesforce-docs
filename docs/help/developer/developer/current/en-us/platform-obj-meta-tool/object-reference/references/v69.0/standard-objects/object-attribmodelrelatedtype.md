---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eac31685d2d45aa2bec87d181492073951c7ff6fc032c4ed529c782df315e50f
title: AttribModelRelatedType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attribmodelrelatedtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodelrelatedtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afaa14388d24ae3eb557679661b5a8379e2914e6c8414d26ca3886608c619b6a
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

