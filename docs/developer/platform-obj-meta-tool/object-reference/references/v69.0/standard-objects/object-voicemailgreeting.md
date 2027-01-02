---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccb4a05fdc9bdde0a8f3bf04b3390a96ebc4d3880a8f3b7fe6c52238e80ae449
title: VoiceMailGreeting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicemailgreeting.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailgreeting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5f7e1fda8f34f375e5fabcde607f4867a8f6dcb906f96b9c73c075e37213da3
products:
  - Salesforce Platform
---
# VoiceMailGreeting

Represents a custom greeting message that plays upon reaching a user’s voicemail.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### DurationInSeconds

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The duration of the voicemail greeting message in seconds.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the greeting is the user’s default greeting (`true`) or not (`false`).

### MediaContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the related content document.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the voicemail greeting message.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the voicemail greeting message owner.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceMailGreetingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceMailGreetingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

