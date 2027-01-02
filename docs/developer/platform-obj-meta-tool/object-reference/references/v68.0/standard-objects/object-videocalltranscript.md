---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7615d657b53874a6970972246762e599edcfa216e76a5fe31e251f9279a2aa1
title: VideoCallTranscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocalltranscript.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocalltranscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bc196a18a473a983bea55c8f8f98384ae63f79a1b243f012495af1f60f7859a
products:
  - Salesforce Platform
---
# VideoCallTranscript

Represents the complete transcript text and metadata of a recorded video call.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### IsTranscriptTruncated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the transcript is truncated (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The unique name for the video call transcript record.

### TotalDuration

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** Required. The difference between the end timestamp of the last entry and the start timestamp of the first entry in the transcript. This field helps identify the longest transcript for a given call. The unit of measurement is seconds.

### TranscribedLanguage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language in which the transcript is generated.

### TranscriptContent

- **Type:** textarea
- **Description:** The full content of the video call transcript in the JSON or CSV format, including all spoken sentences during the call, with timestamps and speaker information.

### TranscriptCreationTimestamp

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Required. The date and time when the transcript was created by the transcription service.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Specifies how the transcript was generated.
- **Possible values:**
  - **ai-generated** — ai-generated — Generated using advanced AI transcription tools
  - **post-call** — post-call — Generated after the call using the final recording
  - **real-time** — real-time — Generated during the call, before the recording is available

### UsageType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. The source from where the video call originated.
- **Possible values:**
  - **eci** — eci — Einstein Conversation Insights

### VideoCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. Reference to the associated parent video call.

This field is a relationship field.
- **Relationship name:** VideoCall
- **Relationship type:** masterdetail
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### VideoCallRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reference to the associated optional parent video call recording.

This field is a relationship field.
- **Relationship name:** VideoCallRecording
- **Relationship type:** relationship
- **Refers to:** [VideoCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecording.html)

### VideoCallStartTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The start time of the video call recording to use with the transcript for calculating relative timestamps.

