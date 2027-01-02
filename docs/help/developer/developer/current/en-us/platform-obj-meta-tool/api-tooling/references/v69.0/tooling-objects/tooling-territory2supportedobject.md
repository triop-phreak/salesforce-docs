---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e9701aa8e933edf36b9ae912dba4c842b194944551a4992438cd3faf789b6fc
title: Territory2SupportedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-territory2supportedobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-territory2supportedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2c09438b90044634f7ae9926b07ad1d798837bf1caa22c614c528651378d485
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

