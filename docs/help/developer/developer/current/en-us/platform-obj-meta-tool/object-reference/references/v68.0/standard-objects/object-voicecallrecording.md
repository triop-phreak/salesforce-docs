---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d051fcac681e5fa4489e252954b0b384622b8d336388356d839b72ce76653c9
title: VoiceCallRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecallrecording.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallrecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fcab2154f342ce4ea9aaa11f4eadfbe76fd9380fc8325515172fed6aa0c8c5f
products:
  - Salesforce Platform
---
# VoiceCallRecording

Represents a call recording in Salesforce Voice and Sales Dialer.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### DurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The total length (in seconds) of the voice call recording.

This value depends on which parameters are passed to the `PATCH /telephony/v1/voiceCalls/{CALL ID}` API.

- If the totalRecordingDuration parameter is passed, then `DurationInSeconds` = `totalRecordingDuration`.
- If the agentInteractionDuration and totalHoldDuration parameters are passed, then `DurationInSeconds` = `agentInteractionDuration` + `totalHoldDuration`.
- If the agentInteractionDuration, totalHoldDuration, and totalRecordingDuration parameters are passed, then `DurationInSeconds` = `totalRecordingDuration`.

### IntelligenceScore

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The intelligence score of the recording.

### IsConsented

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Whether the call recording was indicated as consented or not.
- **Default value:** false

### MediaContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related media content, a ContentDocument. The record counts toward your org’s file storage quota.

This is a relationship field.
- **Relationship name:** MediaContent
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the call recording file.

### NumberOfAudioChannels

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0

### RecordingFileFormat

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0

### RecordingStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** The time and date that the recording was started.

### UploadDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The time and date that the recording was uploaded.

### UserAudioChannelNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0

### VoiceCallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the related phone call. The property `nillable` has been removed in API version 50.0 and later.

This is a relationship field.
- **Relationship name:** VoiceCall
- **Relationship type:** relationship
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceCallRecordingChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [VoiceCallRecordingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceCallRecordingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

