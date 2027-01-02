---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4471e8d9a7f7bb32e4e05eb9335d572eb43f6b4a028641358deb6b68475e02ad
title: ServicePresenceStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-servicepresencestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-servicepresencestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231d2f03a51236d640d7548f2ab3aab8400dfcd75afd42fd64b4955cb5d0d0ed
products:
  - Salesforce Platform
---
# ServicePresenceStatus

Represents a presence status that can be assigned to a service channel.

## Version

Introduced in API version 54.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Available only if Omni-Channel is enabled in your org.

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the object in the API.

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the presence status.

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the presence status.

