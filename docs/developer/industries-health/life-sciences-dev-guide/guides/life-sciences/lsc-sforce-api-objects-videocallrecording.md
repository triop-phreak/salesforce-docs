---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33e2d56e38f853e79799a6147815665f995c9d2acc366a28d31115d0914c5b97
title: VideoCallRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-videocallrecording.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-videocallrecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a867a0b890f153b8495224f421dd7e0ad0b869560216f91afcb2084cc52511b8
products:
  - Life Sciences
---

# VideoCallRecording

Standard and custom fields extend the standard `VideoCallRecording` object to represent a recording from a video call, such as a video recording, a voice recording, or a transcript. This object is availavle in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DurationInSeconds

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The video call duration in seconds, not the recording duration.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Time the call ended, in universal time coordinated (UTC).

### ExpirationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the recording link expires.

### ExternalRecordingKey

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The unique ID of the video call recording, from the recording provider. For example, the Zoom ID of the recording.

### ExternalRecordingKeyLong

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The unique link to access the video call recording.

### FileSizeInByte

- **Type**: long
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The size of the video call recording, in bytes.

### FileType

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The file type of the video call recording.
- **Possible values**:

  - `MP4`—Video file
  - `M4A`—Audio-only file
  - `TIMELINE`—Time stamp file in JSON format.
  - `TRANSCRIPT`—Transcription files in VTT format.
  - `CHAT`—Text file containing chat messages from the video call.
  - `CC`—File containing closed captions of the video call recording. The file is in VTT format.

### IsRecordingAccessEnabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the recording is accessible (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is `null`, the user only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The name of the video call recording, entered by the sales rep.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start time of the video call recording.

### VideoCallRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the VideoCall record (the parent record).

  This field is a relationship field.

- **Relationship Name**: VideoCallRecord
- **Relationship Type**: Master-detail
- **Refers To**: VideoCall (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [VideoCallrecordingChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

**See Also**

- [_Object Reference for the Salesforce Platform_: VideoCallRecording](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocallrecording.htm)
