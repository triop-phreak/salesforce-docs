---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 510af201d52d6b115177d08477de0f6efe85bdfddd57d6ff58d6fa44c43488d6
title: VoiceCallQualityFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecallqualityfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallqualityfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ee4c75c8efc7a3b380ef062a40a5b4fe022ee70de52b22c40b98ba209e6c1c
products:
  - Salesforce Platform
---
# VoiceCallQualityFeedback

Represents feedback given by a Sales Dialer user about the quality of a [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.md) .

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### FeedbackText

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The detailed feedback about a call left by a user.

### FeedbackType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The feedback category (Call could not connect, Audio lagged, etc.) selected by a user.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user leaving the feedback.

### VoiceCallId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.md).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceCallQualityFeedbackOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceCallQualityFeedbackShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

