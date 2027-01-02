---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01a2e16fed77f3018deb229e1384ed1086a2729d831dbd5564c8b70bd78f384e
title: SetupAssistantStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-setupassistantstep.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-setupassistantstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4d9184501798fe85884f03516c6a9229ad8f42181ff5bd87516800a8b40802
products:
  - Salesforce Platform
---
# SetupAssistantStep

For internal use only.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssistantType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort

### IsComplete

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Setup Assistant Step.

