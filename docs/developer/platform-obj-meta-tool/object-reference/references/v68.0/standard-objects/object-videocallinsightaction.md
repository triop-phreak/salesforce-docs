---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95b359ecc4fc7b0e866a23689cc3ff62bac4e07188b2542c4e15cc202850a2ba
title: VideoCallInsightAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallinsightaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsightaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4df60c1997ab46cc729e107b9fcda5ec1f14099319c4d97373c6389cba6284d
products:
  - Salesforce Platform
---
# VideoCallInsightAction

Represents a suggested follow-up action derived from a video call insight. VideoCallInsightAction manages recommended steps—such as sending an email, creating a task, or scheduling a meeting—that address specific moments, including competitor mentions, pricing discussions, or objections.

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
- **Description:** ID of the reference record associated with the generated action.

This field is a relationship field.
- **Relationship name:** ActionReference
- **Relationship type:** relationship
- **Refers to:** [VideoCallInsightReason](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsightreason.html)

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

### VideoCallInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the VideoCallInsight record associated with a video call. Each record represents the call insight of a specific recording or transcript within a call.

This field is a relationship field.
- **Relationship name:** VideoCallInsight
- **Relationship type:** masterdetail
- **Refers to:** [VideoCallInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsight.html)

