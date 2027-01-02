---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c3c2be80a2f840340deb6a55704a71640a3e6b41caed11b9daad5a1ed833970
title: CallCoachingMediaProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-callcoachingmediaprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcoachingmediaprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35dcb8d7d721f841d7d568a37ccb3a9429c53223197b97489c45a7ad43c5bf58
products:
  - Salesforce Platform
---
# CallCoachingMediaProvider

Represents the media provider for call recordings.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConversationVendorInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** ConversationVendorInfo
- **Relationship type:** relationship
- **Refers to:** [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationvendorinfo.html)

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the connection with the provider is active or not.

### ProviderDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the media provider.

### ProviderName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The name of the media provider.

