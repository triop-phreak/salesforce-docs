---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 983ca253bd8953aa5c08466ed5cf4fad8bb1ce37b817ab387a3b21c25a4a2196
title: VoiceMailMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicemailmessage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailmessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ddb5f91fb4ac77b8e9bfb39d2b13a545b17542004c7cf387a5985f1017d4dad
products:
  - Salesforce Platform
---
# VoiceMailMessage

Represents a prerecorded voicemail message.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### DurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The duration of a prerecorded voicemail message in seconds.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether the message is the context user’s default voicemail drop message.

### MediaContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the file.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the prerecorded voicemail message.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The owner of the prerecorded voicemail message.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceMailMessageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceMailMessageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

