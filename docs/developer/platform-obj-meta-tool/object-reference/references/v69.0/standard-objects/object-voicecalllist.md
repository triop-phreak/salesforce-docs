---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c22f98a65fc8fce007dcc8fef2fd8888682f7ea3b64b4d86ec9e094a13826d5b
title: VoiceCallList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicecalllist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecalllist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0045f281de68ca08c0ab73cb25660da20a888662941b3980901d0ae7e237b8a
products:
  - Salesforce Platform
---
# VoiceCallList

Represents a prioritized list of numbers to call.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the call list is active or not.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the call list.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the call list owner.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceCallListOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceCallListShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

