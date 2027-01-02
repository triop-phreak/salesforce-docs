---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb81b12b281b4ed17a55bae68d3acb79f7b33b0e930ae97b2cbae856530b6b3d
title: VoiceCallInsightAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecallinsightaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsightaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3f57b1274719d77c05bc2e986ffecab790a560718c19df36094ee101e98f10a
products:
  - Salesforce Platform
---
# VoiceCallInsightAction

Represents a suggested follow-up action derived from a voice call insight. VoiceCallInsightAction manages recommended steps—such as sending an email, creating a task, or scheduling a meeting—that address specific moments, including competitor mentions, pricing discussions, or objections.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Einstein Conversation Insight must be enabled and the user requires the Conversation Insights for Sales permission set.

## Fields

### ActionCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The category that classifies the purpose of the action.
- **Possible values:**
  - **FollowUp** — FollowUp
  - **NeedsAttention** — NeedsAttention

### ActionReferenceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the record associated with the generated action.

This field is a relationship field.
- **Relationship name:** ActionReference
- **Relationship type:** relationship
- **Refers to:** [VoiceCallInsightReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsightreason.html)

### ActionType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The specific type of action to be performed for the insight.

The default value is `CreateTaskWithDate`.
- **Possible values:**
  - **CreateCalendarEvent** — CreateCalendarEvent
  - **CreateTaskWithDate** — CreateTaskWithDate (default)
  - **EciCreateCallback** — EciCreateCallback
  - **EciScheduleMeetings** — EciScheduleMeetings
  - **EciSendCallResponse** — EciSendCallResponse
  - **ViewContactProfile** — ViewContactProfile
- **Default value:** CreateTaskWithDate

### CompletionDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the action was completed.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the insight action.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the insight action.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **Completed** — Completed
- **Default value:** Active

### VoiceCallInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the VoiceCallInsight record associated with a voice call. Each record represents the call insight of a specific recording or transcript within a call.

This field is a relationship field.
- **Relationship name:** VoiceCallInsight
- **Relationship type:** masterdetail
- **Refers to:** [VoiceCallInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsight.html)

