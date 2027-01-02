---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16af4e326a00bb6fabd0cec5f0ab3c1ee2b609e4b08bfb634c4b0d17fc9a725b
title: EnablementCoachingSessionChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enablementcoachingsessionchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementcoachingsessionchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a82e56835aaf37fd33bc4dd323faab883ea2749e1c2016c97ec1bec79e7a0f1f
products:
  - Salesforce Platform
---
# EnablementCoachingSessionChangeEvent

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ChangeEventHeader

- **Type:** complexvalue

### EnablementCoachingId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** EnablementCoachingId
- **Relationship type:** relationship
- **Refers to:** EnablementCoaching

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create
- **Description:** The name of the EnablementCoachingSessionChangeEvent.

### RelatedRecordId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RelatedRecordId
- **Relationship type:** polymorphic
- **Refers to:** Visit, FTestMain

### ReplayId

- **Type:** string
- **Properties:** Nillable

