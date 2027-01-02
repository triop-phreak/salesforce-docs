---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebbefd46830e471819652064ed89a08db537c739223216874119132e35ba1002
title: VideoCallInsightReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videocallinsightreason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsightreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3226c3d0061a9fea632adaf2a07b3c1f769c860b4b8352c753792a022d1e4045
products:
  - Salesforce Platform
---
# VideoCallInsightReason

Represents the video call insight reason that contains the insight keyword, insight moments associated with a keyword, and the number of keyword occurrences.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Einstein Conversation Insight must be enabled and the user requires the Conversation Insights for Sales permission set.

## Fields

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the insight reason.

### OccurrenceInfo

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The metadata associated with the insight reason.

### OccurrenceSnippet

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The specific excerpt from the video call transcript that helped generate the insight. Reserved for future use.

### SpeakerParticipantId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** ID of the associated VideoCallParticipant record.

This field is a relationship field.
- **Relationship name:** SpeakerParticipant
- **Relationship type:** relationship
- **Refers to:** [VideoCallParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallparticipant.html)

### VideoCallInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the VideoCallInsight record associated with a video call. Each record represents the call insight of a specific recording or transcript within a call.

This field is a relationship field.
- **Relationship name:** VideoCallInsight
- **Relationship type:** masterdetail
- **Refers to:** [VideoCallInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsight.html)

