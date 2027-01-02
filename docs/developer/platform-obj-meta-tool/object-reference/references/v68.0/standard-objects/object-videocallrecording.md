---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c108c7aafda173cd3162ba85c732f3dff068cf8c71f9142ce124956c377a5cc
title: VideoCallRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallrecording.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a269c375cb64e0ea3b37750f40f3ed6233acf1487b5157c33a9b62d7be35b972
products:
  - Salesforce Platform
---
# VideoCallRecording

Represents a recording from a video call, such as a video recording, a voice recording, or a transcript. Video call recordings aren’t saved in Salesforce.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The video call duration in seconds, not the recording duration.

### EndDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Time the call ended, in universal time coordinated (UTC).

### ExpirationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Reserved for internal use. This field applies only to calls that are manually uploaded in Einstein Conversation Insights (ECI).

### ExternalRecordingKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the video call recording, from the recording provider. For example, the Zoom ID of the recording. This value is unique.

### ExternalRecordingKeyLong

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The ID of the video call recording, from the recording provider, that's more than 255 characters. For example, the MS Team ID of the recording. This value is unique.

If `ExternalRecordingKey` is null, this ID is used by default.

### FileSizeInByte

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The size of the video call recording, in bytes. A 0-byte value for video calls with the `FileType` of `TRANSCRIPT` is expected behavior. This entity is still used with Google Meet and Microsoft Teams integrations to locate and process the vendor's data.

### FileType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The file type of the video call recording.

Possible values are:

- `MP4`—Video file
- `M4A`—Audio-only file
- `TIMELINE`—Time stamp file in JSON format.
- `TRANSCRIPT`—Transcription files in VTT format.
- `CHAT`—Text file containing chat messages from the video call.
- `CC`—File containing closed captions of the video call recording. The file is in VTT format.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the video call recording, entered by the sales rep.

### StartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The start time of the video call recording.

### VideoCallRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 51.0
- **Description:** ID of the VideoCall record (the parent record).

This is a relationship field.
- **Relationship name:** VideoCallRecord
- **Relationship type:** masterdetail
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VideoCallRecordingChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 51.0.

