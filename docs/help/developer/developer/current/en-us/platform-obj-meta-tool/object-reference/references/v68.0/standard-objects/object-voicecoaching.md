---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8257875ceb313e6db2e20cfee971477c9cc0e396d78361d79a32ee4a1b95f48
title: VoiceCoaching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecoaching.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecoaching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 118ee11cf28fd410120ce7ccb180c46c38e5ee27485578c6dd35eb96af3b42ab
products:
  - Salesforce Platform
---
# VoiceCoaching

Represents a call that is using call monitoring.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the manager monitoring the call.

### RelatedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the call list owner.

### TraineeId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Unique
- **Description:** The ID of the call list owner.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceCoachingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceCoachingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

