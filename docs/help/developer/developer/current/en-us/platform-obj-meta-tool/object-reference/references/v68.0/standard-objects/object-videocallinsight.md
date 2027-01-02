---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9036ab116d9c5f9a64177609bf8f1a214c5b3a3bf8c5ae41d63d84298e5d9463
title: VideoCallInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf924f9b41c4f8971695e6388465f659e75813a14fdf306a2ad544963e84fe85
products:
  - Salesforce Platform
---
# VideoCallInsight

Represents the video call insight data associated with a video call. Each record represents the call insight of a specific recording or transcript within a call.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Einstein Conversation Insight must be enabled and the user requires the Conversation Insights for Sales permission set.

## Fields

### ContextDescription

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### EngagementInsightType

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The unique identifier of the platform setup entity that defines the configuration for this engagement insight type.

### GenerationDateTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Required. The timestamp when the call insight was generated.

### InsightConfigName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the insight configuration, or category, used to classify the insight.

### InsightLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language associated with the insight type. Each insight type is currently limited to a single language. If the same insight type is mapped to a different language, a new insight type is created.

### InsightModel

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. The category of the insight type.

The default value is `KEYWORD`.
- **Possible values:**
  - **FOUNDTIONAL** — FOUNDTIONAL — Foundational
  - **GENERATIVE** — GENERATIVE
  - **KEYWORD** — KEYWORD (default)
  - **SITUATIONAL** — SITUATIONAL
  - **TIME_BASED** — TIME_BASED — Time-Based
- **Default value:** KEYWORD

### InsightOccurenceCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### InsightSubject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The specific text, phrase, or subject identified in the video call transcript that serves as the basis for the insight.

### InsightText

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The text content of the insight derived from the video call transcript.

### IsUserEdited

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Description:** Indicates whether an insight has been edited by a user (`true`) or not (`false`).

The default value is `false`.

.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the Video Call Insight.

### ReasoningText

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### Scope

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. The scope of the insight type.

The default value is `Organization`.
- **Possible values:**
  - **Organization** — Organization (default)
  - **User** — User
- **Default value:** Organization

### SubjectParticipantId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** SubjectParticipant
- **Relationship type:** relationship
- **Refers to:** [VideoCallParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallparticipant.html)

### VideoCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated parent VideoCall record.

This field is a relationship field.
- **Relationship name:** VideoCall
- **Relationship type:** masterdetail
- **Refers to:** [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### VideoCallRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated parent VideoCallRecording record.

This field is a relationship field.
- **Relationship name:** VideoCallRecording
- **Relationship type:** relationship
- **Refers to:** [VideoCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallrecording.html)

### VideoCallTranscriptId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated VideoCallTranscript record.

This field is a relationship field.
- **Relationship name:** VideoCallTranscript
- **Relationship type:** relationship
- **Refers to:** [VideoCallTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocalltranscript.html)

