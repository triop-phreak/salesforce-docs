---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba2847874a4b47cbb00664714cfd74ba1f0d65507c4a551be90c3d9efce7799a
title: VoiceMailContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicemailcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8ecf170f3e3ff493d4489a0c8b21cd3312724a88a19270f48aae5af50c5b90f
products:
  - Salesforce Platform
---
# VoiceMailContent

Represents a voicemail message left by a caller to the context user.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### DurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The duration of the voicemail message in seconds.

### FirstHeardDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time and date when the user first listened to the voicemail message.

### MediaContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related media content, a [ContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocument.htm). The record counts toward your org’s file storage quota.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the voicemail message.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner of the voicemail message.

### VoiceCallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related Dialer call.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceMailContentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceMailContentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

