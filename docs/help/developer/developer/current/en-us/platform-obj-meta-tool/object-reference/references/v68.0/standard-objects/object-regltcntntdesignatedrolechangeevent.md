---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49dc6bab79d049a4c2dc742e4b9b5cfe326575b5ab65fde8a205093e4b7c83e5
title: RegltCntntDesignatedRoleChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-regltcntntdesignatedrolechangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-regltcntntdesignatedrolechangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e1f6158a25567ea1bd52560af1788806267fa7875ccdf013b6832c85d36de8d
products:
  - Salesforce Platform
---
# RegltCntntDesignatedRoleChangeEvent

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ChangeEventHeader

- **Type:** complexvalue

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create
- **Description:** The name of the RegltCntntDesignatedRoleChangeEvent.

### RegltCntntId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RegltCntntId
- **Relationship type:** relationship
- **Refers to:** RegltCntnt

### RegltCntntRoleDefId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RegltCntntRoleDefId
- **Relationship type:** relationship
- **Refers to:** RegltCntntRoleDef

### ReplayId

- **Type:** string
- **Properties:** Nillable

