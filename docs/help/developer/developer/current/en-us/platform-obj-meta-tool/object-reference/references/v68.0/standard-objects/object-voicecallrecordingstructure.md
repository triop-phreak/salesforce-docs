---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 532e408bbe1f8e01de618fdd54db4f38998d25336f16f44a4f74b924bf317e6c
title: VoiceCallRecordingStructure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecallrecordingstructure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallrecordingstructure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55d9dbe62e5162b50e3bd1c103964745d383c9e7f0e8d4ea6fa8f39607b48325
products:
  - Salesforce Platform
---
# VoiceCallRecordingStructure

Represents the structure of a voice call recording, which includes voice call participants, speaking order, start offset, and end offset.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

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
- **Description:** The name of the voice call recording.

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
- **Properties:** None
- **Description:** The transcript of specific segments that the participant was speaking.

### VoiceCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated VoiceCall.

This field is a relationship field.

VoiceCall (the master object)
- **Relationship name:** VoiceCall
- **Relationship type:** masterdetail
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### VoiceCallParticipantId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated VoiceCallParticipant.

This field is a relationship field.
- **Relationship name:** VoiceCallParticipant
- **Relationship type:** relationship
- **Refers to:** [ConversationParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationparticipant.html)

### VoiceCallRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated VoiceCallRecording.

This field is a relationship field.
- **Relationship name:** VoiceCallRecording
- **Relationship type:** relationship
- **Refers to:** [VoiceCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallrecording.html)

