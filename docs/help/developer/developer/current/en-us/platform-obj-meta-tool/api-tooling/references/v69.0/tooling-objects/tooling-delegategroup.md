---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09bf335190edabdbcc5399e56f025bd83ebf18c99525ce92fc7f703fcacb813b
title: DelegateGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-delegategroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-delegategroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d9cdc082979a1b7725b071564d17426a59021dfc8d830ce50726c5c4d6449fe
products:
  - Salesforce Platform
---
# DelegateGroup

Represents a Delegate Group for queries.

## Version

Introduced in API version 57.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 33.0
- **Description:** The unique developer name for the delegate group.

### IsLoginAccessEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 10.0
- **Description:** Indicates login access is enabled for the developer group.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label for the developer group.

