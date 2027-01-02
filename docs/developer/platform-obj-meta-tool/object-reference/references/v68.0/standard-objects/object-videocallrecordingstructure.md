---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12f2a9c3937f1c51c304584ef54688229a0cf1ef0d52551199843403af868d35
title: VideoCallRecordingStructure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallrecordingstructure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecordingstructure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a7f6f7c7b845d510d2fdd4f85a6841cc454f02934038db8881a92fd454cdab5
products:
  - Salesforce Platform
---
# VideoCallRecordingStructure

Represents the structure of a video call recording, having relation to a video call participant, speaking order, start offset, and end offset.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Einstein Conversation Insight must be enabled and the user requires the Conversation Insights for Sales permission set.

## Fields

### ListenRatio

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** Required. The ratio of the time the speaker spent listening versus talking on the call.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the video call recording.

### ParticipantSpeakingOrder

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Required. The sequence in which participants first spoke during the call. Only the initial speaking turn of each participant is captured.

### TalkRatio

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** Required. The ratio of the time that the speaker spent talking versus listening on the call.

### TalkSegment

- **Type:** textarea
- **Description:** The transcript of specific segments that the participant was speaking.

### VideoCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated VideoCall.

This field is a relationship field.
- **Relationship name:** VideoCall
- **Relationship type:** masterdetail
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### VideoCallParticipantId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated VideoCallParticipant.

This field is a relationship field.
- **Relationship name:** VideoCallParticipant
- **Relationship type:** relationship
- **Refers to:** [VideoCallParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallparticipant.html)

### VideoCallRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Required. ID of the associated VideoCallRecording.

This field is a relationship field.
- **Relationship name:** VideoCallRecording
- **Relationship type:** relationship
- **Refers to:** [VideoCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecording.html)

