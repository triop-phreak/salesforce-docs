---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed10d905cb6147d9c2342b75a040be9954b8a8899eb81574fc0e1da1c78bc752
title: Territory2SupportedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-territory2supportedobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-territory2supportedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad70b535bd38a085815c8d06c210ef89e1f117cbc44a9df06199770ec239ee09
products:
  - Salesforce Platform
---
# Territory2SupportedObject

Represents the object type supported by territories.

## Version

Introduced in API version 57.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Enable the Manage Territories user permission.

## Fields

### DefaultAccessLevel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Default access level for objects assigned to territories.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier of the field.

### ObjectType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Object type supported by the territory.

### State

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Status of the support activation of the object type.

