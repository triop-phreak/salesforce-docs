---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66a210683a7f25dad06071c09e8d972afeafba19060e4b4442b49632352246e2
title: VoiceCallInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicecallinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c494d6592e343698ec8f42c5dd79636dcdab6e3fcc6c7cc26ad470071e1520a
products:
  - Salesforce Platform
---
# VoiceCallInsight

Represents the voice call insight data associated with a voice call. Each record represents the call insight of a specific recording or transcript within a call.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Einstein Conversation Insight must be enabled and the user requires the Conversation Insights for Sales permission set.

## Fields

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

### InsightOccurrenceCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times a particular insight occurred in the transcript.

### InsightSubject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The specific text, phrase, or subject identified in the voice call transcript that serves as the basis for the insight.

### InsightText

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The text content of the insight derived from the voice call transcript.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the insight type.

### Scope

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. The scope of the insight type.

The default value is `Organization`.
- **Possible values:**
  - **Organization** — Organization (default)
  - **User** — User
- **Default value:** Organization

### VoiceCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the associated parent VoiceCall.

This field is a relationship field.
- **Relationship name:** VoiceCall
- **Relationship type:** masterdetail
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### VoiceCallRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated parent VoiceCallRecording.

This field is a relationship field.
- **Relationship name:** VoiceCallRecording
- **Relationship type:** relationship
- **Refers to:** [VoiceCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallrecording.html)

### VoiceCallTranscript

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The transcript of the voice call. This field requires the canUserDoCloudIntegration permission.

