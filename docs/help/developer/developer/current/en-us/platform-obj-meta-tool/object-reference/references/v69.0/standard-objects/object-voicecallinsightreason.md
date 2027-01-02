---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f12bfdc13bdbec7cb2ad1f971f17de85d62779c1198c924f4e6f07921653262a
title: VoiceCallInsightReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicecallinsightreason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsightreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e8f5ad406204cdaf502cb426a09fd1b0d8127e324205fcc8e4bda8d7d0eda0f
products:
  - Salesforce Platform
---
# VoiceCallInsightReason

Represents the voice call insight reason that contains the insight keyword, insight moments associated with a keyword, and the number of keyword occurrences.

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
- **Description:** The specific excerpt from the voice call transcript that helped generate the insight. Reserved for future use.

### VoiceCallInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the VoiceCallInsight data associated with a voice call. Each record represents the call insight of a specific recording or transcript within a call.

This field is a relationship field.
- **Relationship name:** VoiceCallInsight
- **Relationship type:** masterdetail
- **Refers to:** [VoiceCallInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallinsight.html)

