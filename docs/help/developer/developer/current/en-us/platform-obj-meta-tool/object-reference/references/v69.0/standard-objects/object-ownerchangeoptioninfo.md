---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 970b44e8dae489b081ab61f2fea3cb9a42e4c33f025d1895535fa85ffd3c8c09
title: OwnerChangeOptionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ownerchangeoptioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ownerchangeoptioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe47922971b8d4cc38e819434384316af22d527599e93d7f8c1538b24011629c
products:
  - Salesforce Platform
---
# OwnerChangeOptionInfo

Represents default and optional actions that can be performed when a record’s owner is changed.

## Version

Introduced in API version 35.0.

Available in API version 35.0 and later, but to query for change owner metadata, use the OwnerChangeOptionInfo object in Tooling API instead. For more information, see [OwnerChangeOptionInfo](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_ownerchangeoptioninfo.htm) in the Tooling API.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

Use `EntityId` or `DurableId` when querying this object.

## Fields

### DefaultValue

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### EntityDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### IsEditable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the Change Owner Option Info.

### ParentId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0

