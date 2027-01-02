---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 350a5c18b5f511e5077923c0d429699a6c476581eab0e524687c3f387f0086f9
title: ConvAnalysisTopicEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convanalysistopicentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convanalysistopicentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df7c6a830d547ba3730e2dd2523b302f58899adf595a6f60ef59f8b15bea5230
products:
  - Salesforce Platform
---

# ConvAnalysisTopicEntry

Represents a single entry under the ConvAnalysisTopic object. An entry represents a segment of a video or voice call that is associated with a conversation analysis topic.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Users need the Sales Signals permission set and the Sales Signals feature must be enabled.

## Fields

### BulletGenerationsIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The generation ID used to track the LLM-generated response for feedback purposes.

### CallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the voice or video call that corresponds to the entry.

This field is a polymorphic relationship field.
- **Relationship name:** Call
- **Relationship type:** polymorphic
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### ConvAnalysisTopicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The conversation analysis topic associated with the entry.

This field is a relationship field.
- **Relationship name:** ConvAnalysisTopic
- **Relationship type:** masterdetail
- **Refers to:** [ConvAnalysisTopic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convanalysistopic.html)

### SnippetStartTime

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The timestamp when the call is associated with the current topic entry.

### Summary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The LLM-generated call summary that corresponds to the parent topic.

